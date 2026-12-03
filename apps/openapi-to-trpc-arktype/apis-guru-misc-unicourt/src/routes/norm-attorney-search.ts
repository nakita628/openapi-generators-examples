import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NormAttorneySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normAttorneySearchRouter = t.router({
  getNormAttorneySearch: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(NormAttorneySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneySearchNormAttorneySearchId: t.procedure
    .input(
      type({
        normAttorneySearchId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(NormAttorneySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
