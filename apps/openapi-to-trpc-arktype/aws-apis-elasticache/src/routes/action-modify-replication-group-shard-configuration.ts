import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllowedNodeGroupIdSchema, ReshardingConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyReplicationGroupShardConfigurationRouter = t.router({
  getActionModifyReplicationGroupShardConfiguration: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        NodeGroupCount: 'number.integer',
        ApplyImmediately: 'boolean',
        'ReshardingConfiguration?': type(
          type(ReshardingConfigurationSchema).and('unknown'),
        ).array(),
        'NodeGroupsToRemove?': type(type(AllowedNodeGroupIdSchema).and('unknown')).array(),
        'NodeGroupsToRetain?': type(type(AllowedNodeGroupIdSchema).and('unknown')).array(),
        Action: "'ModifyReplicationGroupShardConfiguration'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReplicationGroupShardConfiguration: t.procedure
    .input(type({ Action: "'ModifyReplicationGroupShardConfiguration'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
