import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListDashboardsRouter = t.router({
  getActionListDashboards: t.procedure
    .input(
      type({
        'DashboardNamePrefix?': 'string',
        'NextToken?': 'string',
        Action: "'ListDashboards'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListDashboards: t.procedure
    .input(type({ 'NextToken?': 'string', Action: "'ListDashboards'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
