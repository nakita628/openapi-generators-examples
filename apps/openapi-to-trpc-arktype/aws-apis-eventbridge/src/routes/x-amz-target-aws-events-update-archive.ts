import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateArchiveRequestSchema, UpdateArchiveResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsUpdateArchiveRouter = t.router({
  postXAmzTargetAWSEventsUpdateArchive: t.procedure
    .input(UpdateArchiveRequestSchema)
    .output(UpdateArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
