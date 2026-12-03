import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MicrosoftGraphComplianceSchema } from '../components'

const t = initTRPC.create()

export const complianceRouter = t.router({
  getCompliance: t.procedure
    .input(
      type({
        '$select?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphComplianceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompliance: t.procedure
    .input(MicrosoftGraphComplianceSchema)
    .output(MicrosoftGraphComplianceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
