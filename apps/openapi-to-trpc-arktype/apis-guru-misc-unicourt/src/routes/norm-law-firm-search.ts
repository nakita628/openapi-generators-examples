import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NormLawFirmSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normLawFirmSearchRouter = t.router({
  getNormLawFirmSearch: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(NormLawFirmSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmSearchNormLawFirmSearchId: t.procedure
    .input(
      type({
        normLawFirmSearchId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(NormLawFirmSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
