import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteNetworkInterfacePermissionRouter = t.router({
  getActionDeleteNetworkInterfacePermission: t.procedure
    .input(
      type({
        NetworkInterfacePermissionId: 'string',
        'Force?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'DeleteNetworkInterfacePermission'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInterfacePermission: t.procedure
    .input(type({ Action: "'DeleteNetworkInterfacePermission'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
