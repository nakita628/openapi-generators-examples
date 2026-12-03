import { initTRPC, TRPCError } from '@trpc/server'
import { GetTokenRequestSchema, GetTokenSchema } from '../components'

const t = initTRPC.create()

export const getTokenRouter = t.router({
  postGetToken: t.procedure
    .input(GetTokenRequestSchema)
    .output(GetTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
