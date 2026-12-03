import { initTRPC, TRPCError } from '@trpc/server'
import { NetworkStatusGetRequestSchema, NetworkStatusGetResponseSchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  postNetworkStatusGet: t.procedure
    .input(NetworkStatusGetRequestSchema)
    .output(NetworkStatusGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
