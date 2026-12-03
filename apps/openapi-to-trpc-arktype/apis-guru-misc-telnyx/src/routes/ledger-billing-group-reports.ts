import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LedgerBillingGroupReportSchema, NewLedgerBillingGroupReportSchema } from '../components'

const t = initTRPC.create()

export const ledgerBillingGroupReportsRouter = t.router({
  postLedgerBillingGroupReports: t.procedure
    .input(NewLedgerBillingGroupReportSchema)
    .output(type({ 'data?': LedgerBillingGroupReportSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerBillingGroupReportsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': LedgerBillingGroupReportSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
