import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const geocodeAddressHandler = new Hono().get(
  '/geocode-address',
  sValidator(
    'query',
    z.object({
      address: z.string().exactOptional(),
      'house-number': z.string().exactOptional(),
      street: z.string().exactOptional(),
      city: z.string().exactOptional(),
      county: z.string().exactOptional(),
      state: z.string().exactOptional(),
      'postal-code': z.string().exactOptional(),
      'country-code': z.string().exactOptional(),
      'language-code': z.string().default('en').exactOptional(),
      'fuzzy-search': z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
