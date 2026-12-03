import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListServicePipelineProvisionedResourcesOutputSchema,
  ResourceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResources: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        serviceName: type(ResourceNameSchema).and(
          type('unknown').describe(
            "The name of the service whose pipeline's provisioned resources you want.",
          ),
        ),
      }),
    )
    .output(ListServicePipelineProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
