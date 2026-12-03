import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const kpiRouter = t.router({
  getKpiDauDataSeries: t.procedure
    .input(type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiMauDataSeries: t.procedure
    .input(type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiNewUsersDataSeries: t.procedure
    .input(type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiUninstallsDataSeries: t.procedure
    .input(type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
