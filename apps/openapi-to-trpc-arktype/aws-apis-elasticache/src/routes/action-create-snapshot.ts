import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotRouter = t.router({
  getActionCreateSnapshot: t.procedure
    .input(
      type({
        'ReplicationGroupId?': 'string',
        'CacheClusterId?': 'string',
        SnapshotName: 'string',
        'KmsKeyId?': 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateSnapshot'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshot: t.procedure
    .input(type({ Action: "'CreateSnapshot'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
