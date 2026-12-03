import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClusterStateListSchema, DateSchema, ListClustersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListClustersRouter = t.router({
  postXAmzTargetElasticMapReduceListClusters: t.procedure
    .input(
      type({
        'Marker?': 'string',
        'CreatedAfter?': type(DateSchema).and(
          type('unknown').describe(
            'The creation date and time beginning value filter for listing clusters.',
          ),
        ),
        'CreatedBefore?': type(DateSchema).and(
          type('unknown').describe(
            'The creation date and time end value filter for listing clusters.',
          ),
        ),
        'ClusterStates?': type(ClusterStateListSchema).and(
          type('unknown').describe(
            'The cluster state filters to apply when listing clusters. Clusters that change state while this action runs may be not be returned as expected in the list of clusters.',
          ),
        ),
      }),
    )
    .output(ListClustersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
