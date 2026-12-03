import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListCustomVerificationEmailTemplatesRouter = t.router({
  getActionListCustomVerificationEmailTemplates: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 50',
        Action: "'ListCustomVerificationEmailTemplates'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListCustomVerificationEmailTemplates: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListCustomVerificationEmailTemplates'",
        Version: "'2010-12-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
