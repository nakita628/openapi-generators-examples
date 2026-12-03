import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statsHandler = new Hono().get(
  '/stats/car',
  sValidator(
    'query',
    z.object({
      api_key: z.string().exactOptional(),
      country: z.enum(['us', 'ca']).default('us').exactOptional(),
      car_type: z.enum(['new', 'used']).default('used').exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      taxonomy_vin: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
