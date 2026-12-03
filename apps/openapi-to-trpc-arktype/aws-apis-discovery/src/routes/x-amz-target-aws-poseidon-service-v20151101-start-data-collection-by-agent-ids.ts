import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDataCollectionByAgentIdsRequestSchema,
  StartDataCollectionByAgentIdsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIds: t.procedure
    .input(StartDataCollectionByAgentIdsRequestSchema)
    .output(StartDataCollectionByAgentIdsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
