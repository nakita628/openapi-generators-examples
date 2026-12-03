import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListMonitoredResourcesResponseSchema,
  ResourcePermissionSchema,
  ResourceTypeFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const monitoredResourcesRouter = t.router({
  postMonitoredResources: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type({
          'ResourcePermission?': type(ResourcePermissionSchema).and(
            type('unknown').describe(' The permission status of a resource. '),
          ),
          'ResourceTypeFilters?': type(ResourceTypeFiltersSchema).and(
            type('unknown').describe(
              ' The type of resource that you wish to retrieve, such as log groups. ',
            ),
          ),
        }).describe(
          ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
        ),
      }),
    )
    .output(ListMonitoredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
