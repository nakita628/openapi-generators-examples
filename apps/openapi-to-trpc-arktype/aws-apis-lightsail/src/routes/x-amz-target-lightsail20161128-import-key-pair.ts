import { initTRPC, TRPCError } from '@trpc/server'
import { ImportKeyPairRequestSchema, ImportKeyPairResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128ImportKeyPairRouter = t.router({
  postXAmzTargetLightsail20161128ImportKeyPair: t.procedure
    .input(ImportKeyPairRequestSchema)
    .output(ImportKeyPairResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
