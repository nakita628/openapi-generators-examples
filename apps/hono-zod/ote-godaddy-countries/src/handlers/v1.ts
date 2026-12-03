import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    sValidator(
      'query',
      z.object({
        marketId: z.string(),
        regionTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        regionName: z.string().exactOptional(),
        sort: z.enum(['key', 'label']).default('key').exactOptional(),
        order: z.enum(['ascending', 'descending']).default('ascending').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/countries/:countryKey',
    sValidator('param', z.object({ countryKey: z.string() })),
    sValidator(
      'query',
      z.object({
        marketId: z.string(),
        sort: z.enum(['key', 'label']).default('key').exactOptional(),
        order: z.enum(['ascending', 'descending']).default('ascending').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
