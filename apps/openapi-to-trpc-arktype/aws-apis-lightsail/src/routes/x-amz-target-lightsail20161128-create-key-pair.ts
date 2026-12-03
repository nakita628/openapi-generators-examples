import { initTRPC, TRPCError } from '@trpc/server'
import { CreateKeyPairRequestSchema, CreateKeyPairResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128CreateKeyPair: t.procedure
    .input(CreateKeyPairRequestSchema)
    .output(CreateKeyPairResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
