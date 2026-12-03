import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CaseCountAnalyticsByCaseTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCaseTypeRouter = t.router({
  getCaseCountAnalyticsByCaseType: t.procedure
    .input(
      type({
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
      }),
    )
    .output(CaseCountAnalyticsByCaseTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
