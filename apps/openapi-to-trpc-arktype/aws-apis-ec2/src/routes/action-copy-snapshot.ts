import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCopySnapshotRouter = t.router({
  getActionCopySnapshot: t.procedure
    .input(
      type({
        'Description?': 'string',
        'DestinationOutpostArn?': 'string',
        'DestinationRegion?': 'string',
        'Encrypted?': 'boolean',
        'KmsKeyId?': 'string',
        'PresignedUrl?': 'string',
        SourceRegion: 'string',
        SourceSnapshotId: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CopySnapshot'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopySnapshot: t.procedure
    .input(type({ Action: "'CopySnapshot'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
