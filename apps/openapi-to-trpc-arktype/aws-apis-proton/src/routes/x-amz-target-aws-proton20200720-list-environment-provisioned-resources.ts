import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListEnvironmentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResources: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        environmentName: type(ResourceNameSchema).and(
          type('unknown').describe('The environment name.'),
        ),
      }),
    )
    .output(ListEnvironmentProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
