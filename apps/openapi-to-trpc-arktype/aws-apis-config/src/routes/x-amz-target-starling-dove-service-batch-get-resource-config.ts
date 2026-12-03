import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetResourceConfigRequestSchema,
  BatchGetResourceConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceBatchGetResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceBatchGetResourceConfig: t.procedure
    .input(BatchGetResourceConfigRequestSchema)
    .output(BatchGetResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
