import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetNamespaceDeletionStatusRequestSchema,
  GetNamespaceDeletionStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatus: t.procedure
    .input(GetNamespaceDeletionStatusRequestSchema)
    .output(GetNamespaceDeletionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
