import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const geocodeAddressHandler = new Hono().get(
  '/geocode-address',
  sValidator(
    'query',
    v.object({
      address: v.optional(v.string()),
      'house-number': v.optional(v.string()),
      street: v.optional(v.string()),
      city: v.optional(v.string()),
      county: v.optional(v.string()),
      state: v.optional(v.string()),
      'postal-code': v.optional(v.string()),
      'country-code': v.optional(v.string()),
      'language-code': v.optional(v.string(), 'en'),
      'fuzzy-search': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
