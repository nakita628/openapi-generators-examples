import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CaseCountAnalyticsByPartyRoleResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByPartyRoleRouter = t.router({
  getCaseCountAnalyticsByPartyRole: t.procedure
    .input(
      type({
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        pageNumber: 'number.integer >= 1',
      }),
    )
    .output(CaseCountAnalyticsByPartyRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
