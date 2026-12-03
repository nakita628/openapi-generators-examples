import { initTRPC, TRPCError } from '@trpc/server'
import {
  SubmitTaskStateChangeRequestSchema,
  SubmitTaskStateChangeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChangeRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChange: t.procedure
    .input(SubmitTaskStateChangeRequestSchema)
    .output(SubmitTaskStateChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
