import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CachePostRequestSchema } from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  postCache: t.procedure.input(CachePostRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCacheNonce: t.procedure.input(type({ nonce: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
