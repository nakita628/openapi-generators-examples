import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutExternalEvaluationRequestSchema,
  PutExternalEvaluationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutExternalEvaluationRouter = t.router({
  postXAmzTargetStarlingDoveServicePutExternalEvaluation: t.procedure
    .input(PutExternalEvaluationRequestSchema)
    .output(PutExternalEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
