import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateModelExplainabilityJobDefinitionRequestSchema,
  CreateModelExplainabilityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelExplainabilityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateModelExplainabilityJobDefinition: t.procedure
    .input(CreateModelExplainabilityJobDefinitionRequestSchema)
    .output(CreateModelExplainabilityJobDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
