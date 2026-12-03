import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FuzzySearchResponseSchema, SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        'AllowStale?': 'boolean',
        'AuthToken?': 'string',
        'Context?': 'string',
        'Filter?': 'string',
        'Headers?': type({ '[string]': 'string' }),
        'Namespace?': 'string',
        'NextToken?': 'string',
        'Params?': type({ '[string]': 'string' }),
        'PerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Prefix?': 'string',
        'Region?': 'string',
        'Reverse?': 'boolean',
        'WaitIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'WaitTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchFuzzy: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        'AllowStale?': 'boolean',
        'AuthToken?': 'string',
        'Context?': 'string',
        'Filter?': 'string',
        'Headers?': type({ '[string]': 'string' }),
        'Namespace?': 'string',
        'NextToken?': 'string',
        'Params?': type({ '[string]': 'string' }),
        'PerPage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'Prefix?': 'string',
        'Region?': 'string',
        'Reverse?': 'boolean',
        'Text?': 'string',
        'WaitIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'WaitTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(FuzzySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
