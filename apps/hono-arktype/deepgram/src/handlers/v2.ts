import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    type({
      'callback?': 'string',
      'callback_method?': V2SpeakPostParametersCallbackMethodSchema,
      'mip_opt_out?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tag?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'bit_rate?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          V2SpeakPostParametersBitRate0Schema,
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 4000 & number.integer <= 650000'),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 4000 & number.integer <= 192000'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'container?': V2SpeakPostParametersContainerSchema,
      'encoding?': V2SpeakPostParametersEncodingSchema,
      'expressivity?': V2SpeakPostParametersExpressivitySchema,
      model: 'string',
      'normalize_volume?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sample_rate?': V2SpeakPostParametersSampleRateSchema,
      'speed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0.5 & number <= 1.5 & number % 0.05'),
      'priority?': V2SpeakPostParametersPrioritySchema,
    }),
  ),
  sValidator('json', SpeakV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
