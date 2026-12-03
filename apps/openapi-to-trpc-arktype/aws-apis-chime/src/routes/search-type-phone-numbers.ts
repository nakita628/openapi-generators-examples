import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchAvailablePhoneNumbersResponseSchema } from '../components'

const t = initTRPC.create()

export const searchTypePhoneNumbersRouter = t.router({
  getSearchTypePhoneNumbers: t.procedure
    .input(
      type({
        'area-code?': 'string',
        'city?': 'string',
        'country?': type('string').and(/[A-Z]{2}/),
        'state?': 'string',
        'toll-free-prefix?': type('string')
          .and(/^8(00|33|44|55|66|77|88)$/)
          .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
        'phone-number-type?': "'Local' | 'TollFree'",
        'max-results?': 'number.integer >= 1 & number.integer <= 500',
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
        type: "'phone-numbers'",
      }),
    )
    .output(SearchAvailablePhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
