import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeModelQualityJobDefinitionRequestSchema,
  DescribeModelQualityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeModelQualityJobDefinition: t.procedure
    .input(DescribeModelQualityJobDefinitionRequestSchema)
    .output(DescribeModelQualityJobDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
