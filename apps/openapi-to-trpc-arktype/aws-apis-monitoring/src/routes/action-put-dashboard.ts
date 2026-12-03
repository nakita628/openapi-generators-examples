import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionPutDashboardRouter = t.router({
  getActionPutDashboard: t.procedure
    .input(
      type({
        DashboardName: 'string',
        DashboardBody: 'string',
        Action: "'PutDashboard'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutDashboard: t.procedure
    .input(type({ Action: "'PutDashboard'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
