import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorResponseSchema,
  V2SpeakPostParametersBitRate0Schema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersPrioritySchema,
  SpeakV2RequestSchema,
  SpeakV2AcceptedResponseSchema,
} from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(SpeakV2AcceptedResponseSchema)),
          },
        },
      },
      '400': {
        description:
          'Invalid Request. Inline control violations return a structured error whose `err_code` names the rule: `CONTROL_COMBINATION_INVALID` (pronunciation combined with speed or pause, or all three together), `PAUSE_SPEED_CAP_EXCEEDED` (a pause marker with `speed` above `1.15`), `BREAK_OUT_OF_RANGE` (a pause outside 500-3000 ms), `BREAK_INCREMENT_INVALID` (a pause off the 100 ms grid), `BREAKS_LIMIT_EXCEEDED` (more than 8 pause markers, or two pauses with no text between them), `BREAK_SYNTAX_INVALID` (a malformed pause marker, such as a simple marker without backslashes or an escaped structured marker), plus the existing pronunciation and speed codes. A `speed` of `1.0` does not count as a speed control for the combination rules. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
    security: [{ ApiKeyAuth: [] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        callback: Schema.optionalKey(Schema.String),
        callback_method: Schema.Literals(['POST', 'PUT']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('POST')),
        ),
        mip_opt_out: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        tag: Schema.optionalKey(
          Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ]),
        ),
        bit_rate: Schema.Union([
          V2SpeakPostParametersBitRate0Schema,
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(4000),
              Schema.isLessThanOrEqualTo(650000),
            ),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(4000),
              Schema.isLessThanOrEqualTo(192000),
            ),
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed(48000))),
        container: V2SpeakPostParametersContainerSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('wav')),
        ),
        encoding: V2SpeakPostParametersEncodingSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('mp3')),
        ),
        expressivity: V2SpeakPostParametersExpressivitySchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed(0)),
        ),
        model: Schema.String,
        normalize_volume: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        sample_rate: V2SpeakPostParametersSampleRateSchema.pipe(
          Schema.withDecodingDefaultType(Effect.succeed(24000)),
        ),
        speed: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isGreaterThanOrEqualTo(0.5),
            Schema.isLessThanOrEqualTo(1.5),
            Schema.isMultipleOf(0.05),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        priority: Schema.optionalKey(V2SpeakPostParametersPrioritySchema),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SpeakV2RequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
