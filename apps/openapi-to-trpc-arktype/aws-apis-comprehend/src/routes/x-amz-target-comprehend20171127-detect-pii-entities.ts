import { initTRPC, TRPCError } from '@trpc/server'
import { DetectPiiEntitiesRequestSchema, DetectPiiEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectPiiEntitiesRouter = t.router({
  postXAmzTargetComprehend20171127DetectPiiEntities: t.procedure
    .input(DetectPiiEntitiesRequestSchema)
    .output(DetectPiiEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
