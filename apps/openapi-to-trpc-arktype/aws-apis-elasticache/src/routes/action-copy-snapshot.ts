import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopySnapshotRouter = t.router({
  getActionCopySnapshot: t.procedure
    .input(
      type({
        SourceSnapshotName: 'string',
        TargetSnapshotName: 'string',
        'TargetBucket?': 'string',
        'KmsKeyId?': 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CopySnapshot'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopySnapshot: t.procedure
    .input(type({ Action: "'CopySnapshot'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
