import { initTRPC, TRPCError } from '@trpc/server'
import { StartApplicationRequestSchema, StartApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523StartApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523StartApplication: t.procedure
    .input(StartApplicationRequestSchema)
    .output(StartApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
