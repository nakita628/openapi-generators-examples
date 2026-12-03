import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListSMSSandboxPhoneNumbersRouter = t.router({
  getActionListSMSSandboxPhoneNumbers: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        Action: "'ListSMSSandboxPhoneNumbers'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSMSSandboxPhoneNumbers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListSMSSandboxPhoneNumbers'",
        Version: "'2010-03-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
