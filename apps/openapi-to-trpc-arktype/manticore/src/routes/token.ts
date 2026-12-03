import { initTRPC, TRPCError } from '@trpc/server'
import { TokenRequestSchema, TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  postToken: t.procedure
    .input(TokenRequestSchema)
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
