import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteSecurityGroupRouter = t.router({
  getActionDeleteSecurityGroup: t.procedure
    .input(
      type({
        'GroupId?': 'string',
        'GroupName?': 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteSecurityGroup'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSecurityGroup: t.procedure
    .input(type({ Action: "'DeleteSecurityGroup'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
