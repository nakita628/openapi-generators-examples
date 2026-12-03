import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const popularHandler = new Hono().get(
  '/popular/cars',
  sValidator(
    'query',
    v.object({
      api_key: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
      car_type: v.picklist(['new', 'used']),
      country: v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
