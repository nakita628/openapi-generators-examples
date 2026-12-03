import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSendCustomVerificationEmailRouter = t.router({
  getActionSendCustomVerificationEmail: t.procedure
    .input(
      type({
        EmailAddress: 'string',
        TemplateName: 'string',
        'ConfigurationSetName?': 'string',
        Action: "'SendCustomVerificationEmail'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendCustomVerificationEmail: t.procedure
    .input(type({ Action: "'SendCustomVerificationEmail'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
