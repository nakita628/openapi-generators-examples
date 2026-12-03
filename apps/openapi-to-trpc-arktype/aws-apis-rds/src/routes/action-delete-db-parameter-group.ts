import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBParameterGroupRouter = t.router({
  getActionDeleteDBParameterGroup: t.procedure
    .input(
      type({
        DBParameterGroupName: 'string',
        Action: "'DeleteDBParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBParameterGroup: t.procedure
    .input(type({ Action: "'DeleteDBParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
