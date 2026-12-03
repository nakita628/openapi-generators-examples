import { initTRPC, TRPCError } from '@trpc/server'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  deleteTokens: t.procedure.output(AuthSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
