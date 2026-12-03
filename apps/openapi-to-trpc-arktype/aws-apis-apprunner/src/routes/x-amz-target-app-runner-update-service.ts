import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServiceRequestSchema, UpdateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerUpdateServiceRouter = t.router({
  postXAmzTargetAppRunnerUpdateService: t.procedure
    .input(UpdateServiceRequestSchema)
    .output(UpdateServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
