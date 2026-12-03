import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSshPublicKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteSshPublicKeyRouter = t.router({
  postXAmzTargetTransferServiceDeleteSshPublicKey: t.procedure
    .input(DeleteSshPublicKeyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
