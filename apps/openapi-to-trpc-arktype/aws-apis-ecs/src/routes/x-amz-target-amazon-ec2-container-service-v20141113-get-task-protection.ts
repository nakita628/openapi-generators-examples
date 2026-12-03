import { initTRPC, TRPCError } from '@trpc/server'
import { GetTaskProtectionRequestSchema, GetTaskProtectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtectionRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtection: t.procedure
    .input(GetTaskProtectionRequestSchema)
    .output(GetTaskProtectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
