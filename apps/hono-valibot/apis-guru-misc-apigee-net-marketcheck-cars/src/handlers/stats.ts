import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statsHandler = new Hono().get(
  '/stats/car',
  sValidator(
    'query',
    v.object({
      api_key: v.optional(v.string()),
      country: v.optional(v.picklist(['us', 'ca']), 'us'),
      car_type: v.optional(v.picklist(['new', 'used']), 'used'),
      ymm: v.optional(v.string()),
      ymmt: v.optional(v.string()),
      taxonomy_vin: v.optional(v.string()),
      vin: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
