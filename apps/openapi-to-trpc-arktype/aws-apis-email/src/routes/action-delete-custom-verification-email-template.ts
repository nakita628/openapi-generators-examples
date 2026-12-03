import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCustomVerificationEmailTemplateRouter = t.router({
  getActionDeleteCustomVerificationEmailTemplate: t.procedure
    .input(
      type({
        TemplateName: 'string',
        Action: "'DeleteCustomVerificationEmailTemplate'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomVerificationEmailTemplate: t.procedure
    .input(type({ Action: "'DeleteCustomVerificationEmailTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
