import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutAggregationAuthorizationRequestSchema,
  PutAggregationAuthorizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutAggregationAuthorizationRouter = t.router({
  postXAmzTargetStarlingDoveServicePutAggregationAuthorization: t.procedure
    .input(PutAggregationAuthorizationRequestSchema)
    .output(PutAggregationAuthorizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
