import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBSnapshotRouter = t.router({
  getActionCopyDBSnapshot: t.procedure
    .input(
      type({
        SourceDBSnapshotIdentifier: 'string',
        TargetDBSnapshotIdentifier: 'string',
        'KmsKeyId?': 'string',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        'CopyTags?': 'boolean',
        'PreSignedUrl?': 'string',
        'OptionGroupName?': 'string',
        'TargetCustomAvailabilityZone?': 'string',
        'CopyOptionGroup?': 'boolean',
        'SourceRegion?': 'string',
        Action: "'CopyDBSnapshot'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBSnapshot: t.procedure
    .input(type({ Action: "'CopyDBSnapshot'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
