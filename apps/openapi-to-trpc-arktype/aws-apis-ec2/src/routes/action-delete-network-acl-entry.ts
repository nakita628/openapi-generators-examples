import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteNetworkAclEntryRouter = t.router({
  getActionDeleteNetworkAclEntry: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Egress: 'boolean',
        NetworkAclId: 'string',
        RuleNumber: 'number.integer',
        Action: "'DeleteNetworkAclEntry'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkAclEntry: t.procedure
    .input(type({ Action: "'DeleteNetworkAclEntry'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
