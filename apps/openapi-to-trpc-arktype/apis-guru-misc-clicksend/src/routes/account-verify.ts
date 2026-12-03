import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountVerifyRouter = t.router({
  putAccountVerifySend: t.procedure
    .input(type({ 'country?': 'string', 'type?': 'string', 'user_phone?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountVerifyVerifyActivationToken: t.procedure
    .input(type({ activation_token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
