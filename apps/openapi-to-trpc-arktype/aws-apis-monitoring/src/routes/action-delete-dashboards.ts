import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DashboardNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteDashboardsRouter = t.router({
  getActionDeleteDashboards: t.procedure
    .input(
      type({
        DashboardNames: type(DashboardNameSchema).array(),
        Action: "'DeleteDashboards'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDashboards: t.procedure
    .input(type({ Action: "'DeleteDashboards'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
