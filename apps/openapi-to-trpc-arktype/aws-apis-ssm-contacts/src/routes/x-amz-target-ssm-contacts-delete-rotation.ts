import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRotationRequestSchema, DeleteRotationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeleteRotationRouter = t.router({
  postXAmzTargetSSMContactsDeleteRotation: t.procedure
    .input(DeleteRotationRequestSchema)
    .output(DeleteRotationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
