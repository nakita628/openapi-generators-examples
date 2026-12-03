import { initTRPC, TRPCError } from '@trpc/server'
import { CancelKeyDeletionRequestSchema, CancelKeyDeletionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCancelKeyDeletionRouter = t.router({
  postXAmzTargetTrentServiceCancelKeyDeletion: t.procedure
    .input(CancelKeyDeletionRequestSchema)
    .output(CancelKeyDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
