import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getRegionBrandMarketShareHandler = new Hono().get(
  '/getRegionBrandMarketShare',
  sValidator(
    'query',
    z.object({
      jwt: z.string(),
      brandName: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
