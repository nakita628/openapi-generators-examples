import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableVpcClassicLinkRouter = t.router({
  getActionEnableVpcClassicLink: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        VpcId: 'string',
        Action: "'EnableVpcClassicLink'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVpcClassicLink: t.procedure
    .input(type({ Action: "'EnableVpcClassicLink'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
