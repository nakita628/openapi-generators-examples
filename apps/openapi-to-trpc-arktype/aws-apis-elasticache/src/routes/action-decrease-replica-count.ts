import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConfigureShardSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDecreaseReplicaCountRouter = t.router({
  getActionDecreaseReplicaCount: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        'NewReplicaCount?': 'number.integer',
        'ReplicaConfiguration?': type(type(ConfigureShardSchema).and('unknown')).array(),
        'ReplicasToRemove?': type(StringSchema).array(),
        ApplyImmediately: 'boolean',
        Action: "'DecreaseReplicaCount'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecreaseReplicaCount: t.procedure
    .input(type({ Action: "'DecreaseReplicaCount'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
