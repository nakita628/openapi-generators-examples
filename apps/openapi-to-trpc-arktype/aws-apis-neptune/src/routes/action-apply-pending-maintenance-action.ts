import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionApplyPendingMaintenanceActionRouter = t.router({
  getActionApplyPendingMaintenanceAction: t.procedure
    .input(
      type({
        ResourceIdentifier: 'string',
        ApplyAction: 'string',
        OptInType: 'string',
        Action: "'ApplyPendingMaintenanceAction'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplyPendingMaintenanceAction: t.procedure
    .input(type({ Action: "'ApplyPendingMaintenanceAction'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
