import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDelegationsResponseSchema } from '../components'

const t = initTRPC.create()

export const delegationsRouter = t.router({
  getDelegations: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Max results in the page.',
        ),
      }),
    )
    .output(GetDelegationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
