import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getRegionMarketShareHandler = new Hono().get(
  '/getRegionMarketShare',
  sValidator(
    'query',
    v.object({ jwt: v.string(), regionName: v.optional(v.string(), 'REGION_STATE_CA') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
