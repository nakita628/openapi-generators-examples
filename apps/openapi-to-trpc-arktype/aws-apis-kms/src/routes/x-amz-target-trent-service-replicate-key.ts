import { initTRPC, TRPCError } from '@trpc/server'
import { ReplicateKeyRequestSchema, ReplicateKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceReplicateKeyRouter = t.router({
  postXAmzTargetTrentServiceReplicateKey: t.procedure
    .input(ReplicateKeyRequestSchema)
    .output(ReplicateKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
