import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UsAutocompletionsWritableSchema,
  UsAutocompletionsErrorResponse,
  UsAutocompletionsResponse,
} from '../components'

export const usAutocompletionsHandler = new Hono().post(
  '/us_autocompletions',
  describeRoute({
    operationId: 'autocompletion',
    summary: 'Autocomplete',
    description:
      "Given an address prefix consisting of a partial primary line, as well as optional input of city, state, and zip code, this functionality returns up to 10 full US address suggestions. Not all of them will turn out to be valid addresses; they'll need to be [verified](#operation/verification_us).",
    tags: ['US Autocompletions'],
    responses: { '200': UsAutocompletionsResponse, default: UsAutocompletionsErrorResponse },
  }),
  validator(
    'query',
    type({
      'case?': "'upper' | 'proper'",
      'valid_addresses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
    }),
  ),
  validator('json', UsAutocompletionsWritableSchema),
  validator(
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
