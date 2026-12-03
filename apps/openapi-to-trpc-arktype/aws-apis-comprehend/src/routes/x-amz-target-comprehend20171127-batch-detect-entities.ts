import { initTRPC, TRPCError } from '@trpc/server'
import { BatchDetectEntitiesRequestSchema, BatchDetectEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectEntitiesRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectEntities: t.procedure
    .input(BatchDetectEntitiesRequestSchema)
    .output(BatchDetectEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
