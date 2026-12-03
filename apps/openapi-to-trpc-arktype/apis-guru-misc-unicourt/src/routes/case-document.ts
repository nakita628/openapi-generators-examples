import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CaseDocumentSchema } from '../components'

const t = initTRPC.create()

export const caseDocumentRouter = t.router({
  getCaseDocumentCaseDocumentId: t.procedure
    .input(
      type({
        caseDocumentId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
