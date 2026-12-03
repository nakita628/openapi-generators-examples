import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const similarSalePriceHandler = new Hono().get(
  '/similarSalePrice',
  sValidator(
    'query',
    v.object({
      jwt: v.string(),
      vin: v.string(),
      regionName: v.optional(v.string(), 'REGION_STATE_CA'),
      daysBack: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '45',
        ),
        v.metadata({ default: 45 }),
      ),
      sameYear: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
