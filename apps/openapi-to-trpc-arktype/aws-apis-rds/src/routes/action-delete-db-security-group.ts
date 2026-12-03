import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBSecurityGroupRouter = t.router({
  getActionDeleteDBSecurityGroup: t.procedure
    .input(
      type({
        DBSecurityGroupName: 'string',
        Action: "'DeleteDBSecurityGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSecurityGroup: t.procedure
    .input(type({ Action: "'DeleteDBSecurityGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
