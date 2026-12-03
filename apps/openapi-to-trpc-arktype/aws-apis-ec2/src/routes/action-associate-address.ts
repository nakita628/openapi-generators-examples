import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateAddressRouter = t.router({
  getActionAssociateAddress: t.procedure
    .input(
      type({
        'AllocationId?': 'string',
        'InstanceId?': 'string',
        'PublicIp?': 'string',
        'AllowReassociation?': 'boolean',
        'DryRun?': 'boolean',
        'NetworkInterfaceId?': 'string',
        'PrivateIpAddress?': 'string',
        Action: "'AssociateAddress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateAddress: t.procedure
    .input(type({ Action: "'AssociateAddress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
