import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBClusterParameterGroupRouter = t.router({
  getActionCopyDBClusterParameterGroup: t.procedure
    .input(
      type({
        SourceDBClusterParameterGroupIdentifier: 'string',
        TargetDBClusterParameterGroupIdentifier: 'string',
        TargetDBClusterParameterGroupDescription: 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CopyDBClusterParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBClusterParameterGroup: t.procedure
    .input(type({ Action: "'CopyDBClusterParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
