import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getRegionBrandMarketShareHandler = new Hono().get(
  '/getRegionBrandMarketShare',
  sValidator(
    'query',
    v.object({
      jwt: v.string(),
      brandName: v.string(),
      regionName: v.optional(v.string(), 'REGION_STATE_CA'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
