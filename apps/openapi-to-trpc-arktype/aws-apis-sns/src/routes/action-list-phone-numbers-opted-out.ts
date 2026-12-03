import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListPhoneNumbersOptedOutRouter = t.router({
  getActionListPhoneNumbersOptedOut: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        Action: "'ListPhoneNumbersOptedOut'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPhoneNumbersOptedOut: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        Action: "'ListPhoneNumbersOptedOut'",
        Version: "'2010-03-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
