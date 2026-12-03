import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteNetworkAclRouter = t.router({
  getActionDeleteNetworkAcl: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        NetworkAclId: 'string',
        Action: "'DeleteNetworkAcl'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkAcl: t.procedure
    .input(type({ Action: "'DeleteNetworkAcl'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
