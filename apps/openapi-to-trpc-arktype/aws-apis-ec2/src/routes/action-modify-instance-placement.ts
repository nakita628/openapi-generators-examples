import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyInstancePlacementRouter = t.router({
  getActionModifyInstancePlacement: t.procedure
    .input(
      type({
        'Affinity?': "'default' | 'host'",
        'GroupName?': 'string',
        'HostId?': 'string',
        InstanceId: 'string',
        'Tenancy?': "'dedicated' | 'host'",
        'PartitionNumber?': 'number.integer',
        'HostResourceGroupArn?': 'string',
        'GroupId?': 'string',
        Action: "'ModifyInstancePlacement'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstancePlacement: t.procedure
    .input(type({ Action: "'ModifyInstancePlacement'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
