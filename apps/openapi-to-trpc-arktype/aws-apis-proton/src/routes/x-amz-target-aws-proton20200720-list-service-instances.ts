import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListServiceInstancesFilterListSchema,
  ListServiceInstancesOutputSchema,
  ListServiceInstancesSortBySchema,
  ResourceNameSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceInstancesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceInstances: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(ListServiceInstancesFilterListSchema).and(
          type('unknown').describe(
            'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
          ),
        ),
        'serviceName?': type(ResourceNameSchema).and(
          type('unknown').describe('The name of the service that the service instance belongs to.'),
        ),
        'sortBy?': type(ListServiceInstancesSortBySchema).and(
          type('unknown').describe(
            '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
          ),
        ),
        'sortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            '<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>',
          ),
        ),
      }),
    )
    .output(ListServiceInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
