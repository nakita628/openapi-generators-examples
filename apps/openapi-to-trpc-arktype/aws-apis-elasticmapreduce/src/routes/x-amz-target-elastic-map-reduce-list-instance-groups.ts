import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClusterIdSchema, ListInstanceGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListInstanceGroupsRouter = t.router({
  postXAmzTargetElasticMapReduceListInstanceGroups: t.procedure
    .input(
      type({
        'Marker?': 'string',
        ClusterId: type(ClusterIdSchema).and(
          type('unknown').describe(
            'The identifier of the cluster for which to list the instance groups.',
          ),
        ),
      }),
    )
    .output(ListInstanceGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
