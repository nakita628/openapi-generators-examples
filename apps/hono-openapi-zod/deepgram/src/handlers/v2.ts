import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorResponseSchema,
  V2SpeakPostParametersCallbackMethodSchema,
  V2SpeakPostParametersBitRate0Schema,
  V2SpeakPostParametersContainer0Schema,
  V2SpeakPostParametersContainer1Schema,
  V2SpeakPostParametersContainer2Schema,
  V2SpeakPostParametersContainer3Schema,
  V2SpeakPostParametersContainer4Schema,
  V2SpeakPostParametersEncoding0Schema,
  V2SpeakPostParametersEncoding1Schema,
  V2SpeakPostParametersEncoding2Schema,
  V2SpeakPostParametersEncoding3Schema,
  V2SpeakPostParametersEncoding4Schema,
  V2SpeakPostParametersEncoding5Schema,
  V2SpeakPostParametersEncoding6Schema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersSampleRate0Schema,
  V2SpeakPostParametersSampleRate1Schema,
  V2SpeakPostParametersSampleRate2Schema,
  V2SpeakPostParametersSampleRate3Schema,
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
    z.object({
      callback: z.string().exactOptional(),
      callback_method: V2SpeakPostParametersCallbackMethodSchema.default('POST').exactOptional(),
      mip_opt_out: z.stringbool().default(false).exactOptional(),
      tag: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      bit_rate: z
        .union([
          V2SpeakPostParametersBitRate0Schema,
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(4000).max(650000),
          ),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(4000).max(192000),
          ),
        ])
        .default(48000)
        .exactOptional(),
      container: z
        .union([
          V2SpeakPostParametersContainer0Schema,
          V2SpeakPostParametersContainer1Schema,
          V2SpeakPostParametersContainer2Schema,
          V2SpeakPostParametersContainer3Schema,
          V2SpeakPostParametersContainer4Schema,
        ])
        .default('wav')
        .exactOptional(),
      encoding: z
        .union([
          V2SpeakPostParametersEncoding0Schema,
          V2SpeakPostParametersEncoding1Schema,
          V2SpeakPostParametersEncoding2Schema,
          V2SpeakPostParametersEncoding3Schema,
          V2SpeakPostParametersEncoding4Schema,
          V2SpeakPostParametersEncoding5Schema,
          V2SpeakPostParametersEncoding6Schema,
        ])
        .default('mp3')
        .exactOptional(),
      expressivity: V2SpeakPostParametersExpressivitySchema.default(0).exactOptional(),
      model: z.string(),
      normalize_volume: z.stringbool().default(true).exactOptional(),
      sample_rate: z
        .union([
          V2SpeakPostParametersSampleRate0Schema,
          V2SpeakPostParametersSampleRate1Schema,
          V2SpeakPostParametersSampleRate2Schema,
          V2SpeakPostParametersSampleRate3Schema,
        ])
        .default(24000)
        .exactOptional(),
      speed: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0.5).max(1.5).multipleOf(0.05),
        )
        .default(1)
        .exactOptional(),
      priority: V2SpeakPostParametersPrioritySchema.exactOptional(),
    }),
  ),
  validator('json', SpeakV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
