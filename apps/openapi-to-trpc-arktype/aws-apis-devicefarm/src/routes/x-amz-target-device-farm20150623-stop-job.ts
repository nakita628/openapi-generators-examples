import { initTRPC, TRPCError } from '@trpc/server'
import { StopJobRequestSchema, StopJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623StopJobRouter = t.router({
  postXAmzTargetDeviceFarm20150623StopJob: t.procedure
    .input(StopJobRequestSchema)
    .output(StopJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
