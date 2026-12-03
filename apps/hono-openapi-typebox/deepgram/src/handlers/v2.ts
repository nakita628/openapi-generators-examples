import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorResponseSchema,
  V2SpeakPostParametersCallbackMethodSchema,
  V2SpeakPostParametersTagSchema,
  V2SpeakPostParametersBitRate0Schema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersPrioritySchema,
  SpeakV2RequestSchema,
  SpeakV2AcceptedResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v2Handler = new Hono().post(
  '/v2/speak',
  describeRoute({
    operationId: 'audio_generate_2',
    summary: 'Flux Text to Speech (batch)',
    description:
      "Synthesize a complete block of text into a single audio response using Deepgram's Flux TTS batch (REST) API. Use this for pre-rendering fixed audio (IVR prompts, notifications, narration) where the whole text is known up front and you don't need incremental playback or interruption.",
    tags: ['audio'],
    responses: {
      '200': {
        description:
          'Returns the synthesized audio in the requested encoding as a binary stream. When a `callback` URL is supplied, the request is processed asynchronously and the response body is instead a JSON acknowledgement (Content-Type `application/json`) of the form {"request_id": "..."}, with the audio delivered to the callback URL. Because this endpoint is typed as a binary audio stream, SDK callers that set `callback` receive this JSON acknowledgement through the audio byte iterator as raw bytes and must join the chunks and parse `request_id` themselves.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SpeakV2AcceptedResponseSchema)),
          },
        },
      },
      '400': {
        description:
          'Invalid Request. Inline control violations return a structured error whose `err_code` names the rule: `CONTROL_COMBINATION_INVALID` (pronunciation combined with speed or pause, or all three together), `PAUSE_SPEED_CAP_EXCEEDED` (a pause marker with `speed` above `1.15`), `BREAK_OUT_OF_RANGE` (a pause outside 500-3000 ms), `BREAK_INCREMENT_INVALID` (a pause off the 100 ms grid), `BREAKS_LIMIT_EXCEEDED` (more than 8 pause markers, or two pauses with no text between them), `BREAK_SYNTAX_INVALID` (a malformed pause marker, such as a simple marker without backslashes or an escaped structured marker), plus the existing pronunciation and speed codes. A `speed` of `1.0` does not count as a speed control for the combination rules. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
    security: [{ ApiKeyAuth: [] }],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        callback: Type.Optional(Type.String()),
        callback_method: Type.Optional(
          Type.Intersect([V2SpeakPostParametersCallbackMethodSchema], { default: 'POST' }),
        ),
        mip_opt_out: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tag: Type.Optional(V2SpeakPostParametersTagSchema),
        bit_rate: Type.Optional(
          Type.Union(
            [
              V2SpeakPostParametersBitRate0Schema,
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 4000,
                    () => 'must be >= 4000',
                  ),
                  (value) => Number(value) <= 650000,
                  () => 'must be <= 650000',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 4000,
                    () => 'must be >= 4000',
                  ),
                  (value) => Number(value) <= 192000,
                  () => 'must be <= 192000',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { default: 48000 },
          ),
        ),
        container: Type.Optional(
          Type.Intersect([V2SpeakPostParametersContainerSchema], { default: 'wav' }),
        ),
        encoding: Type.Optional(
          Type.Intersect([V2SpeakPostParametersEncodingSchema], { default: 'mp3' }),
        ),
        expressivity: Type.Optional(
          Type.Intersect([V2SpeakPostParametersExpressivitySchema], { default: 0 }),
        ),
        model: Type.String(),
        normalize_volume: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sample_rate: Type.Optional(
          Type.Intersect([V2SpeakPostParametersSampleRateSchema], { default: 24000 }),
        ),
        speed: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '1',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0.5,
                  () => 'must be >= 0.5',
                ),
                (value) => Number(value) <= 1.5,
                () => 'must be <= 1.5',
              ),
              (value) =>
                ((number) =>
                  (Number.isInteger(number) && (1 / 0.05) % 1 === 0) ||
                  ((remainder) =>
                    Math.min(
                      Math.abs(remainder),
                      Math.abs(remainder - 0.05),
                      Math.abs(remainder + 0.05),
                    ) < 1e-10)(number % 0.05))(Number(value)),
              () => 'must be multiple of 0.05',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        priority: Type.Optional(V2SpeakPostParametersPrioritySchema),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(SpeakV2RequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
