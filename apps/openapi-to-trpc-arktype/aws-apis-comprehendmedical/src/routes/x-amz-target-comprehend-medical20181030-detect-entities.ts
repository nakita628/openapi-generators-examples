import { initTRPC, TRPCError } from '@trpc/server'
import { DetectEntitiesRequestSchema, DetectEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DetectEntitiesRouter = t.router({
  postXAmzTargetComprehendMedical20181030DetectEntities: t.procedure
    .input(DetectEntitiesRequestSchema)
    .output(DetectEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
