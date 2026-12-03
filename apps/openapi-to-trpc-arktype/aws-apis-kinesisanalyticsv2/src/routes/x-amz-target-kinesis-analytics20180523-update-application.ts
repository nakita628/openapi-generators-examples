import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523UpdateApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523UpdateApplication: t.procedure
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
