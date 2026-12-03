import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UsAutocompletionsWritableSchema } from '../components'

export const usAutocompletionsHandler = new Hono().post(
  '/us_autocompletions',
  sValidator(
    'query',
    type({
      'case?': "'upper' | 'proper'",
      'valid_addresses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
    }),
  ),
  sValidator('json', UsAutocompletionsWritableSchema),
  sValidator(
    'form',
    type({
      address_prefix: type('string').describe(
        'Only accepts numbers and street names in an alphanumeric format.\n',
      ),
      'city?': type('string').describe(
        'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      ),
      'state?': type('string').describe(
        'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      ),
      'zip_code?': type('string').describe(
        'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
      ),
      'geo_ip_sort?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
