import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionResetImageAttributeRouter = t.router({
  getActionResetImageAttribute: t.procedure
    .input(
      type({
        Attribute: "'launchPermission'",
        ImageId: 'string',
        'DryRun?': 'boolean',
        Action: "'ResetImageAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetImageAttribute: t.procedure
    .input(type({ Action: "'ResetImageAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
