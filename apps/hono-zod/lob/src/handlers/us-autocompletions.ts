import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UsAutocompletionsWritableSchema } from '../components'

export const usAutocompletionsHandler = new Hono().post(
  '/us_autocompletions',
  sValidator(
    'query',
    z.object({
      case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
      valid_addresses: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .default(false)
        .exactOptional(),
    }),
  ),
  sValidator('json', UsAutocompletionsWritableSchema),
  sValidator(
    'form',
    z.object({
      address_prefix: z
        .string()
        .meta({
          description: 'Only accepts numbers and street names in an alphanumeric format.\n',
        }),
      city: z
        .string()
        .meta({
          description:
            'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        })
        .exactOptional(),
      state: z
        .string()
        .meta({
          description:
            'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        })
        .exactOptional(),
      zip_code: z
        .string()
        .meta({
          description:
            'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
        })
        .exactOptional(),
      geo_ip_sort: z
        .stringbool()
        .meta({
          description:
            'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
