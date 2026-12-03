import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartEntitiesDetectionV2JobRequestSchema,
  StartEntitiesDetectionV2JobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2Job: t.procedure
    .input(StartEntitiesDetectionV2JobRequestSchema)
    .output(StartEntitiesDetectionV2JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
