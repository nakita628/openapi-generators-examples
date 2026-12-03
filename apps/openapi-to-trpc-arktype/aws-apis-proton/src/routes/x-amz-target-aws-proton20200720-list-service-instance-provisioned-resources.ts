import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListServiceInstanceProvisionedResourcesOutputSchema,
  ResourceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        serviceInstanceName: type(ResourceNameSchema).and(
          type('unknown').describe(
            'The name of the service instance whose provisioned resources you want.',
          ),
        ),
        serviceName: type(ResourceNameSchema).and(
          type('unknown').describe(
            'The name of the service that <code>serviceInstanceName</code> is associated to.',
          ),
        ),
      }),
    )
    .output(ListServiceInstanceProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
