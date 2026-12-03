import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const geocodeReverseHandler = new Hono().get(
  '/geocode-reverse',
  sValidator(
    'query',
    z.object({
      latitude: z.string(),
      longitude: z.string(),
      'language-code': z.string().default('en').exactOptional(),
      zoom: z.string().default('address').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
