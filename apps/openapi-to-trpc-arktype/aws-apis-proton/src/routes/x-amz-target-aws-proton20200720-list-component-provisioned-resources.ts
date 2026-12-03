import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListComponentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListComponentProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListComponentProvisionedResources: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        componentName: type(ResourceNameSchema).and(
          type('unknown').describe(
            'The name of the component whose provisioned resources you want.',
          ),
        ),
      }),
    )
    .output(ListComponentProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
