import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CaseUpdateRequestSchema, CaseUpdateSchema } from '../components'

const t = initTRPC.create()

export const caseUpdateRouter = t.router({
  putCaseUpdate: t.procedure
    .input(CaseUpdateRequestSchema)
    .output(CaseUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseUpdateCaseId: t.procedure
    .input(
      type({
        caseId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseUpdateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
