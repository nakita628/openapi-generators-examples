import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteApplicationRequestSchema, DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814DeleteApplication: t.procedure
    .input(DeleteApplicationRequestSchema)
    .output(DeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
