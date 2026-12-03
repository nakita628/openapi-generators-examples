import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteServerRouter = t.router({
  postXAmzTargetTransferServiceDeleteServer: t.procedure
    .input(DeleteServerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
