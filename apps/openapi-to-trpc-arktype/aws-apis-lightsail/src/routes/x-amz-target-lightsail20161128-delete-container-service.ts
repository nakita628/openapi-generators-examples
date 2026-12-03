import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteContainerServiceRequestSchema,
  DeleteContainerServiceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteContainerServiceRouter = t.router({
  postXAmzTargetLightsail20161128DeleteContainerService: t.procedure
    .input(DeleteContainerServiceRequestSchema)
    .output(DeleteContainerServiceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
