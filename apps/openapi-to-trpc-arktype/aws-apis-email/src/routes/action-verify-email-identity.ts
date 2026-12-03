import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionVerifyEmailIdentityRouter = t.router({
  getActionVerifyEmailIdentity: t.procedure
    .input(
      type({ EmailAddress: 'string', Action: "'VerifyEmailIdentity'", Version: "'2010-12-01'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyEmailIdentity: t.procedure
    .input(type({ Action: "'VerifyEmailIdentity'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
