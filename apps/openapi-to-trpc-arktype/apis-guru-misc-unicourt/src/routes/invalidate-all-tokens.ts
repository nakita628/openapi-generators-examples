import { initTRPC, TRPCError } from '@trpc/server'
import { AccessTokenRequestSchema, SuccessSchema } from '../components'

const t = initTRPC.create()

export const invalidateAllTokensRouter = t.router({
  putInvalidateAllTokens: t.procedure
    .input(AccessTokenRequestSchema)
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
