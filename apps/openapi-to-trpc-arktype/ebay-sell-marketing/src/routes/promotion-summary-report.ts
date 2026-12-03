import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SummaryReportResponseSchema } from '../components'

const t = initTRPC.create()

export const promotionSummaryReportRouter = t.router({
  getPromotionSummaryReport: t.procedure
    .input(type({ marketplace_id: 'string' }))
    .output(SummaryReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
