import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDecreaseNodeGroupsInGlobalReplicationGroupRouter = t.router({
  getActionDecreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      type({
        GlobalReplicationGroupId: 'string',
        NodeGroupCount: 'number.integer',
        'GlobalNodeGroupsToRemove?': type(type(StringSchema).and('unknown')).array(),
        'GlobalNodeGroupsToRetain?': type(type(StringSchema).and('unknown')).array(),
        ApplyImmediately: 'boolean',
        Action: "'DecreaseNodeGroupsInGlobalReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      type({ Action: "'DecreaseNodeGroupsInGlobalReplicationGroup'", Version: "'2015-02-02'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
