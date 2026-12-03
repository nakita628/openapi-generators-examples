import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  ListDiscoveredResourcesResponseSchema,
  ResourceIdListSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListDiscoveredResourcesRouter = t.router({
  postXAmzTargetStarlingDoveServiceListDiscoveredResources: t.procedure
    .input(
      type({
        'limit?': 'string',
        'nextToken?': 'string',
        resourceType: type(ResourceTypeSchema).and(
          type('unknown').describe(
            'The type of resources that you want Config to list in the response.',
          ),
        ),
        'resourceIds?': type(ResourceIdListSchema).and(
          type('unknown').describe(
            'The IDs of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered. You can list a minimum of 1 resourceID and a maximum of 20 resourceIds.',
          ),
        ),
        'resourceName?': type(ResourceNameSchema).and(
          type('unknown').describe(
            'The custom name of only those resources that you want Config to list in the response. If you do not specify this parameter, Config lists all resources of the specified type that it has discovered.',
          ),
        ),
        'includeDeletedResources?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether Config includes deleted resources in the results. By default, deleted resources are not included.',
          ),
        ),
      }),
    )
    .output(ListDiscoveredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
