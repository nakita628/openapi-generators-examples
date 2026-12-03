import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteIpamScopeRouter = t.router({
  getActionDeleteIpamScope: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamScopeId: 'string',
        Action: "'DeleteIpamScope'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpamScope: t.procedure
    .input(type({ Action: "'DeleteIpamScope'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
