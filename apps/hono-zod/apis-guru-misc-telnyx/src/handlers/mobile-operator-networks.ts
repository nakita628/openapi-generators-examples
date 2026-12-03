import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mobileOperatorNetworksHandler = new Hono().get(
  '/mobile_operator_networks',
  sValidator(
    'query',
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[name][starts_with]': z
        .string()
        .meta({ examples: ['AT'] })
        .exactOptional(),
      'filter[name][contains]': z
        .string()
        .meta({ examples: ['T&T'] })
        .exactOptional(),
      'filter[name][ends_with]': z
        .string()
        .meta({ examples: ['T'] })
        .exactOptional(),
      'filter[country_code]': z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      'filter[mcc]': z
        .string()
        .meta({ examples: ['310'] })
        .exactOptional(),
      'filter[mnc]': z
        .string()
        .meta({ examples: ['410'] })
        .exactOptional(),
      'filter[tadig]': z
        .string()
        .meta({ examples: ['USACG'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
