import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ComplianceSummarySchema } from '../components'

const t = initTRPC.create()

export const listingViolationSummaryRouter = t.router({
  getListingViolationSummary: t.procedure
    .input(type({ 'compliance_type?': 'string' }))
    .output(ComplianceSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
