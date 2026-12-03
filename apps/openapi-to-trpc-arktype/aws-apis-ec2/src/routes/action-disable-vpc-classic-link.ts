import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableVpcClassicLinkRouter = t.router({
  getActionDisableVpcClassicLink: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VpcId: 'string',
        Action: "'DisableVpcClassicLink'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableVpcClassicLink: t.procedure
    .input(type({ Action: "'DisableVpcClassicLink'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
