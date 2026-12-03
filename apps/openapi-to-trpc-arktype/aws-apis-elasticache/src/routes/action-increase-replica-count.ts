import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConfigureShardSchema } from '../components'

const t = initTRPC.create()

export const ActionIncreaseReplicaCountRouter = t.router({
  getActionIncreaseReplicaCount: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        'NewReplicaCount?': 'number.integer',
        'ReplicaConfiguration?': type(type(ConfigureShardSchema).and('unknown')).array(),
        ApplyImmediately: 'boolean',
        Action: "'IncreaseReplicaCount'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionIncreaseReplicaCount: t.procedure
    .input(type({ Action: "'IncreaseReplicaCount'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
