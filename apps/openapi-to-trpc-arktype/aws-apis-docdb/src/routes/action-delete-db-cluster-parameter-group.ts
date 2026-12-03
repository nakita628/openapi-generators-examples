import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBClusterParameterGroupRouter = t.router({
  getActionDeleteDBClusterParameterGroup: t.procedure
    .input(
      type({
        DBClusterParameterGroupName: 'string',
        Action: "'DeleteDBClusterParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterParameterGroup: t.procedure
    .input(type({ Action: "'DeleteDBClusterParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
