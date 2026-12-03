import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBClusterSnapshotRouter = t.router({
  getActionCopyDBClusterSnapshot: t.procedure
    .input(
      type({
        SourceDBClusterSnapshotIdentifier: 'string',
        TargetDBClusterSnapshotIdentifier: 'string',
        'KmsKeyId?': 'string',
        'PreSignedUrl?': 'string',
        'CopyTags?': 'boolean',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        'SourceRegion?': 'string',
        Action: "'CopyDBClusterSnapshot'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBClusterSnapshot: t.procedure
    .input(type({ Action: "'CopyDBClusterSnapshot'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
