import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCostCategoryDefinitionRequestSchema,
  CreateCostCategoryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinition: t.procedure
    .input(CreateCostCategoryDefinitionRequestSchema)
    .output(CreateCostCategoryDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
