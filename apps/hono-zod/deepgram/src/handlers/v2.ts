import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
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
} from '../components'

export const v2Handler = new Hono().post(
  '/v2/speak',
  sValidator(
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
  sValidator('json', SpeakV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
