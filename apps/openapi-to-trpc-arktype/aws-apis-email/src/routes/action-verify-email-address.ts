import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionVerifyEmailAddressRouter = t.router({
  getActionVerifyEmailAddress: t.procedure
    .input(
      type({ EmailAddress: 'string', Action: "'VerifyEmailAddress'", Version: "'2010-12-01'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyEmailAddress: t.procedure
    .input(type({ Action: "'VerifyEmailAddress'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
