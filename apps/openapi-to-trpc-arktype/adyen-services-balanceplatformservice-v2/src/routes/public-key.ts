import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const publicKeyRouter = t.router({
  getPublicKey: t.procedure
    .input(type({ 'purpose?': 'string', 'format?': 'string' }))
    .output(PublicKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
