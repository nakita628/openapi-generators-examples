import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyIpamScopeRouter = t.router({
  getActionModifyIpamScope: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamScopeId: 'string',
        'Description?': 'string',
        Action: "'ModifyIpamScope'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamScope: t.procedure
    .input(type({ Action: "'ModifyIpamScope'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
