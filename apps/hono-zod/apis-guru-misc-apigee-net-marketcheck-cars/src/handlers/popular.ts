import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const popularHandler = new Hono().get(
  '/popular/cars',
  sValidator(
    'query',
    z.object({
      api_key: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
      car_type: z.enum(['new', 'used']),
      country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
