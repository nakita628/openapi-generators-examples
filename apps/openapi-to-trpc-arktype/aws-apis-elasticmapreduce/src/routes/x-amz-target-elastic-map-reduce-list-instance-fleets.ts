import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClusterIdSchema, ListInstanceFleetsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstanceFleetsRouter = t.router({
  postXAmzTargetElasticMapReduceListInstanceFleets: t.procedure
    .input(
      type({
        'Marker?': 'string',
        ClusterId: type(ClusterIdSchema).and(
          type('unknown').describe('The unique identifier of the cluster.'),
        ),
      }),
    )
    .output(ListInstanceFleetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
