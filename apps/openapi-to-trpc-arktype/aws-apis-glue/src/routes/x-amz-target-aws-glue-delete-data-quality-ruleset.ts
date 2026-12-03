import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDataQualityRulesetRequestSchema,
  DeleteDataQualityRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteDataQualityRulesetRouter = t.router({
  postXAmzTargetAWSGlueDeleteDataQualityRuleset: t.procedure
    .input(DeleteDataQualityRulesetRequestSchema)
    .output(DeleteDataQualityRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
