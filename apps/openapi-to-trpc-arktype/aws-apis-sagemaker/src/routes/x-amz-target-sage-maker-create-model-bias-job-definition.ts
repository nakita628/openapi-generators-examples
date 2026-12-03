import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateModelBiasJobDefinitionRequestSchema,
  CreateModelBiasJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelBiasJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateModelBiasJobDefinition: t.procedure
    .input(CreateModelBiasJobDefinitionRequestSchema)
    .output(CreateModelBiasJobDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
