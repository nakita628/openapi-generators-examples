import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteFlowDefinitionRequestSchema,
  DeleteFlowDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteFlowDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteFlowDefinition: t.procedure
    .input(DeleteFlowDefinitionRequestSchema)
    .output(DeleteFlowDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
