import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterParameterGroupRouter = t.router({
  getActionCreateDBClusterParameterGroup: t.procedure
    .input(
      type({
        DBClusterParameterGroupName: 'string',
        DBParameterGroupFamily: 'string',
        Description: 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateDBClusterParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBClusterParameterGroup: t.procedure
    .input(type({ Action: "'CreateDBClusterParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
