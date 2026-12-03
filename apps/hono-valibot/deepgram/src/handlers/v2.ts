import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  V2SpeakPostParametersCallbackMethodSchema,
  V2SpeakPostParametersBitRate0Schema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersPrioritySchema,
  SpeakV2RequestSchema,
} from '../components'

export const v2Handler = new Hono().post(
  '/v2/speak',
  sValidator(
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
  sValidator('json', SpeakV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
