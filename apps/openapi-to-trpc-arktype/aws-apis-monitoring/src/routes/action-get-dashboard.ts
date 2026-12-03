import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetDashboardRouter = t.router({
  getActionGetDashboard: t.procedure
    .input(type({ DashboardName: 'string', Action: "'GetDashboard'", Version: "'2010-08-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetDashboard: t.procedure
    .input(type({ Action: "'GetDashboard'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
