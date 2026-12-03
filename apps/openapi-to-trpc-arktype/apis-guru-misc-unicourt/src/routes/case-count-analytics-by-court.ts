import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CaseCountAnalyticsByCourtResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCourtRouter = t.router({
  getCaseCountAnalyticsByCourt: t.procedure
    .input(
      type({
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
      }),
    )
    .output(CaseCountAnalyticsByCourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
