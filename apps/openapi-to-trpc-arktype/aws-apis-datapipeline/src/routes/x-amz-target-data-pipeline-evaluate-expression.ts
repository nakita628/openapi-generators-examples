import { initTRPC, TRPCError } from '@trpc/server'
import { EvaluateExpressionInputSchema, EvaluateExpressionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineEvaluateExpressionRouter = t.router({
  postXAmzTargetDataPipelineEvaluateExpression: t.procedure
    .input(EvaluateExpressionInputSchema)
    .output(EvaluateExpressionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
