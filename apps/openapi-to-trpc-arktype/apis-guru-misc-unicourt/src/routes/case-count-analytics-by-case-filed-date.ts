import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CaseCountAnalyticsByCaseFiledDateResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCaseFiledDateRouter = t.router({
  getCaseCountAnalyticsByCaseFiledDate: t.procedure
    .input(
      type({
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
        groupBy: "'Yearly' | 'Quarterly' | 'Monthly' | 'Weekly'",
      }),
    )
    .output(CaseCountAnalyticsByCaseFiledDateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
