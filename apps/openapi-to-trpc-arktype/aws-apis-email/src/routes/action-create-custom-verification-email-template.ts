import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateCustomVerificationEmailTemplateRouter = t.router({
  getActionCreateCustomVerificationEmailTemplate: t.procedure
    .input(
      type({
        TemplateName: 'string',
        FromEmailAddress: 'string',
        TemplateSubject: 'string',
        TemplateContent: 'string',
        SuccessRedirectionURL: 'string',
        FailureRedirectionURL: 'string',
        Action: "'CreateCustomVerificationEmailTemplate'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCustomVerificationEmailTemplate: t.procedure
    .input(type({ Action: "'CreateCustomVerificationEmailTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
