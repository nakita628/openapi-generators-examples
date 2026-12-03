import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionUpdateCustomVerificationEmailTemplateRouter = t.router({
  getActionUpdateCustomVerificationEmailTemplate: t.procedure
    .input(
      type({
        TemplateName: 'string',
        'FromEmailAddress?': 'string',
        'TemplateSubject?': 'string',
        'TemplateContent?': 'string',
        'SuccessRedirectionURL?': 'string',
        'FailureRedirectionURL?': 'string',
        Action: "'UpdateCustomVerificationEmailTemplate'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateCustomVerificationEmailTemplate: t.procedure
    .input(type({ Action: "'UpdateCustomVerificationEmailTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
