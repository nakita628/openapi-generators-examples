import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateServicePrimaryTaskSetRequestSchema,
  UpdateServicePrimaryTaskSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSetRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSet: t.procedure
      .input(UpdateServicePrimaryTaskSetRequestSchema)
      .output(UpdateServicePrimaryTaskSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
