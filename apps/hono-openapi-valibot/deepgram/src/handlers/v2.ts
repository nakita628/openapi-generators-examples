import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorResponseSchema,
  V2SpeakPostParametersCallbackMethodSchema,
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
        content: { 'application/json': { schema: resolver(SpeakV2AcceptedResponseSchema) } },
      },
      '400': {
        description:
          'Invalid Request. Inline control violations return a structured error whose `err_code` names the rule: `CONTROL_COMBINATION_INVALID` (pronunciation combined with speed or pause, or all three together), `PAUSE_SPEED_CAP_EXCEEDED` (a pause marker with `speed` above `1.15`), `BREAK_OUT_OF_RANGE` (a pause outside 500-3000 ms), `BREAK_INCREMENT_INVALID` (a pause off the 100 ms grid), `BREAKS_LIMIT_EXCEEDED` (more than 8 pause markers, or two pauses with no text between them), `BREAK_SYNTAX_INVALID` (a malformed pause marker, such as a simple marker without backslashes or an escaped structured marker), plus the existing pronunciation and speed codes. A `speed` of `1.0` does not count as a speed control for the combination rules. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
    },
    security: [{ ApiKeyAuth: [] }],
  }),
  validator(
    'query',
    v.object({
      callback: v.optional(v.string()),
      callback_method: v.optional(V2SpeakPostParametersCallbackMethodSchema, 'POST'),
      mip_opt_out: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      tag: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      bit_rate: v.pipe(
        v.optional(
          v.union([
            V2SpeakPostParametersBitRate0Schema,
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 4000, maximum: 650000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(4000),
              v.maxValue(650000),
            ),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 4000, maximum: 192000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(4000),
              v.maxValue(192000),
            ),
          ]),
          '48000',
        ),
        v.metadata({ default: 48000 }),
      ),
      container: v.optional(V2SpeakPostParametersContainerSchema, 'wav'),
      encoding: v.optional(V2SpeakPostParametersEncodingSchema, 'mp3'),
      expressivity: v.pipe(
        v.optional(V2SpeakPostParametersExpressivitySchema, '0'),
        v.metadata({ default: 0 }),
      ),
      model: v.string(),
      normalize_volume: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      sample_rate: v.pipe(
        v.optional(V2SpeakPostParametersSampleRateSchema, '24000'),
        v.metadata({ default: 24000 }),
      ),
      speed: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0.5, maximum: 1.5, multipleOf: 0.05 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0.5),
            v.maxValue(1.5),
            v.multipleOf(0.05),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      priority: v.optional(V2SpeakPostParametersPrioritySchema),
    }),
  ),
  validator('json', SpeakV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
