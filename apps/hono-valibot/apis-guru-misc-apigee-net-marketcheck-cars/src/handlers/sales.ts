import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const salesHandler = new Hono().get(
  '/sales/car',
  sValidator(
    'query',
    v.object({
      api_key: v.optional(v.string()),
      car_type: v.optional(v.picklist(['new', 'used']), 'used'),
      make: v.optional(v.string()),
      mm: v.optional(v.string()),
      ymm: v.optional(v.string()),
      ymmt: v.optional(v.string()),
      taxonomy_vin: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
      vin: v.optional(v.string()),
      country: v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
