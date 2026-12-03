import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionOptInPhoneNumberRouter = t.router({
  getActionOptInPhoneNumber: t.procedure
    .input(type({ phoneNumber: 'string', Action: "'OptInPhoneNumber'", Version: "'2010-03-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionOptInPhoneNumber: t.procedure
    .input(type({ Action: "'OptInPhoneNumber'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
