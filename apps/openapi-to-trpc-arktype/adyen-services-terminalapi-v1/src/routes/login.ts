import { initTRPC, TRPCError } from '@trpc/server'
import { LoginRequestSchema, LoginResponseSchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(LoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
