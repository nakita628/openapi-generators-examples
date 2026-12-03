import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('json', UsAutocompletionsWritableSchema),
  validator(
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
