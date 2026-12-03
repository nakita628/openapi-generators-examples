import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UsAutocompletionsWritableSchema } from '../components'

export const usAutocompletionsHandler = new Hono().post(
  '/us_autocompletions',
  sValidator(
    'query',
    v.object({
      case: v.optional(v.picklist(['upper', 'proper']), 'upper'),
      valid_addresses: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.union([v.literal(true), v.literal(false)]),
        ),
        'false',
      ),
    }),
  ),
  sValidator('json', UsAutocompletionsWritableSchema),
  sValidator(
    'form',
    v.object({
      address_prefix: v.pipe(
        v.string(),
        v.description('Only accepts numbers and street names in an alphanumeric format.\n'),
      ),
      city: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          ),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          ),
        ),
      ),
      zip_code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
          ),
        ),
      ),
      geo_ip_sort: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
