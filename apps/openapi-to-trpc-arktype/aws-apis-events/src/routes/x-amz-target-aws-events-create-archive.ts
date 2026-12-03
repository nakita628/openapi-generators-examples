import { initTRPC, TRPCError } from '@trpc/server'
import { CreateArchiveRequestSchema, CreateArchiveResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreateArchiveRouter = t.router({
  postXAmzTargetAWSEventsCreateArchive: t.procedure
    .input(CreateArchiveRequestSchema)
    .output(CreateArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
