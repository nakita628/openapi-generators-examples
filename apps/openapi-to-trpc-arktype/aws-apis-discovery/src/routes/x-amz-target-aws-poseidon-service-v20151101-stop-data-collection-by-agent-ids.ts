import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopDataCollectionByAgentIdsRequestSchema,
  StopDataCollectionByAgentIdsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIds: t.procedure
    .input(StopDataCollectionByAgentIdsRequestSchema)
    .output(StopDataCollectionByAgentIdsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
