import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetCustomVerificationEmailTemplateRouter = t.router({
  getActionGetCustomVerificationEmailTemplate: t.procedure
    .input(
      type({
        TemplateName: 'string',
        Action: "'GetCustomVerificationEmailTemplate'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCustomVerificationEmailTemplate: t.procedure
    .input(type({ Action: "'GetCustomVerificationEmailTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
