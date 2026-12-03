import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCheckIfPhoneNumberIsOptedOutRouter = t.router({
  getActionCheckIfPhoneNumberIsOptedOut: t.procedure
    .input(
      type({
        phoneNumber: 'string',
        Action: "'CheckIfPhoneNumberIsOptedOut'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCheckIfPhoneNumberIsOptedOut: t.procedure
    .input(type({ Action: "'CheckIfPhoneNumberIsOptedOut'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
