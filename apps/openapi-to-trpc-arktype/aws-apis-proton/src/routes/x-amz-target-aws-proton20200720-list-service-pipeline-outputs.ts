import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServicePipelineOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServicePipelineOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListServicePipelineOutputs: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        serviceName: type(ResourceNameSchema).and(
          type('unknown').describe("The name of the service whose pipeline's outputs you want."),
        ),
      }),
    )
    .output(ListServicePipelineOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
