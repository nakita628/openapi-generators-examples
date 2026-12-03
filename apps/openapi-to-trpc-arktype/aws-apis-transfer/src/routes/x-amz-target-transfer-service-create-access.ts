import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAccessRequestSchema, CreateAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateAccessRouter = t.router({
  postXAmzTargetTransferServiceCreateAccess: t.procedure
    .input(CreateAccessRequestSchema)
    .output(CreateAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
