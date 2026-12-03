import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetIdentityFeedbackForwardingEnabledRouter = t.router({
  getActionSetIdentityFeedbackForwardingEnabled: t.procedure
    .input(
      type({
        Identity: 'string',
        ForwardingEnabled: 'boolean',
        Action: "'SetIdentityFeedbackForwardingEnabled'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityFeedbackForwardingEnabled: t.procedure
    .input(type({ Action: "'SetIdentityFeedbackForwardingEnabled'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
