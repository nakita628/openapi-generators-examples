import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DashboardChartSchema, DashboardCountSchema } from '../components'

const t = initTRPC.create()

export const dashboardRouter = t.router({
  getDashboardCharts: t.procedure.output(type({ 'data?': DashboardChartSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDashboardCounts: t.procedure.output(type({ 'data?': DashboardCountSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
