import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/tax/countrycode',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .meta({ examples: ['api.taxrates.io'] })
          .exactOptional(),
        country_code: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        zip: z
          .string()
          .meta({ examples: ['71642'] })
          .exactOptional(),
        'product_codes[]': z
          .string()
          .meta({ examples: ['C010'] })
          .exactOptional(),
        'province ': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2020-09-02'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tax/ip',
    sValidator(
      'query',
      z.object({
        domain: z
          .string()
          .meta({ examples: ['api.taxrates.io'] })
          .exactOptional(),
        ip: z
          .string()
          .meta({ examples: ['86.139.70.49'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        zip: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        product_code: z
          .string()
          .meta({ examples: ['C010'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
