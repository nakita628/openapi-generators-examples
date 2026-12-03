import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const passwordForgottenRouter = t.router({
  getPasswordForgotten: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPasswordForgotten: t.procedure
    .input(type({ 'login?': 'string', 'drop_tokens?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPasswordForgottenKey: t.procedure.input(type({ key: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPasswordForgottenKey: t.procedure
    .input(type({ key: 'string', 'pass?': 'string', 'pass2?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
