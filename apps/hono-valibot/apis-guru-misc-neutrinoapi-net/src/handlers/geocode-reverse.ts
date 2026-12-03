import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const geocodeReverseHandler = new Hono().get(
  '/geocode-reverse',
  sValidator(
    'query',
    v.object({
      latitude: v.string(),
      longitude: v.string(),
      'language-code': v.optional(v.string(), 'en'),
      zoom: v.optional(v.string(), 'address'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
