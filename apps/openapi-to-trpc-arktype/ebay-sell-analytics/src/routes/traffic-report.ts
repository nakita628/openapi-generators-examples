import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const trafficReportRouter = t.router({
  getTrafficReport: t.procedure
    .input(
      type({ 'dimension?': 'string', 'filter?': 'string', 'metric?': 'string', 'sort?': 'string' }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
