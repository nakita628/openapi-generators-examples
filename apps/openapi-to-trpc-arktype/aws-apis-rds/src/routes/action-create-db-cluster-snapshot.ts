import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterSnapshotRouter = t.router({
  getActionCreateDBClusterSnapshot: t.procedure
    .input(
      type({
        DBClusterSnapshotIdentifier: 'string',
        DBClusterIdentifier: 'string',
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateDBClusterSnapshot'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBClusterSnapshot: t.procedure
    .input(type({ Action: "'CreateDBClusterSnapshot'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
