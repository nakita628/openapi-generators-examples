import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateNetworkInterfacePermissionRouter = t.router({
  getActionCreateNetworkInterfacePermission: t.procedure
    .input(
      type({
        NetworkInterfaceId: 'string',
        'AwsAccountId?': 'string',
        'AwsService?': 'string',
        Permission: "'INSTANCE-ATTACH' | 'EIP-ASSOCIATE'",
        'DryRun?': 'boolean',
        Action: "'CreateNetworkInterfacePermission'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInterfacePermission: t.procedure
    .input(type({ Action: "'CreateNetworkInterfacePermission'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
