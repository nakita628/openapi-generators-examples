import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyInstanceMaintenanceOptionsRouter = t.router({
  getActionModifyInstanceMaintenanceOptions: t.procedure
    .input(
      type({
        InstanceId: 'string',
        'AutoRecovery?': "'disabled' | 'default'",
        'DryRun?': 'boolean',
        Action: "'ModifyInstanceMaintenanceOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceMaintenanceOptions: t.procedure
    .input(type({ Action: "'ModifyInstanceMaintenanceOptions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
