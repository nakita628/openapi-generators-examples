import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UsAutocompletionsSchema } from '../components'

const t = initTRPC.create()

export const usAutocompletionsRouter = t.router({
  postUsAutocompletions: t.procedure
    .input(
      type({
        'case?': "'upper' | 'proper'",
        'valid_addresses?': 'true | false',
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
        'geo_ip_sort?': type('boolean').describe(
          'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
        ),
      }),
    )
    .output(UsAutocompletionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
