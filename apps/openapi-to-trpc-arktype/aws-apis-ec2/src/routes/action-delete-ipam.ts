import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteIpamRouter = t.router({
  getActionDeleteIpam: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamId: 'string',
        'Cascade?': 'boolean',
        Action: "'DeleteIpam'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpam: t.procedure
    .input(type({ Action: "'DeleteIpam'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
