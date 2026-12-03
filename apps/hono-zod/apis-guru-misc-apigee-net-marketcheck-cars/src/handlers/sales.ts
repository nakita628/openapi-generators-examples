import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const salesHandler = new Hono().get(
  '/sales/car',
  sValidator(
    'query',
    z.object({
      api_key: z.string().exactOptional(),
      car_type: z.enum(['new', 'used']).default('used').exactOptional(),
      make: z.string().exactOptional(),
      mm: z.string().exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      taxonomy_vin: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
