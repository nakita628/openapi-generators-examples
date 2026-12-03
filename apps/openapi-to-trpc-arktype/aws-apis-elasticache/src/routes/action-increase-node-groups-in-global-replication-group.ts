import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RegionalConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionIncreaseNodeGroupsInGlobalReplicationGroupRouter = t.router({
  getActionIncreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      type({
        GlobalReplicationGroupId: 'string',
        NodeGroupCount: 'number.integer',
        'RegionalConfigurations?': type(type(RegionalConfigurationSchema).and('unknown')).array(),
        ApplyImmediately: 'boolean',
        Action: "'IncreaseNodeGroupsInGlobalReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionIncreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      type({ Action: "'IncreaseNodeGroupsInGlobalReplicationGroup'", Version: "'2015-02-02'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
