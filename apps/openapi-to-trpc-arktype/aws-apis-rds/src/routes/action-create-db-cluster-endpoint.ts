import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterEndpointRouter = t.router({
  getActionCreateDBClusterEndpoint: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        DBClusterEndpointIdentifier: 'string',
        EndpointType: 'string',
        'StaticMembers?': type(StringSchema).array(),
        'ExcludedMembers?': type(StringSchema).array(),
        'Tags?': type(type(TagSchema).and('unknown'))
          .array()
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateDBClusterEndpoint'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBClusterEndpoint: t.procedure
    .input(type({ Action: "'CreateDBClusterEndpoint'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
