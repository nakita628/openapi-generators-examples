import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetIdentityMailFromDomainRouter = t.router({
  getActionSetIdentityMailFromDomain: t.procedure
    .input(
      type({
        Identity: 'string',
        'MailFromDomain?': 'string',
        'BehaviorOnMXFailure?': "'UseDefaultValue' | 'RejectMessage'",
        Action: "'SetIdentityMailFromDomain'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityMailFromDomain: t.procedure
    .input(type({ Action: "'SetIdentityMailFromDomain'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
