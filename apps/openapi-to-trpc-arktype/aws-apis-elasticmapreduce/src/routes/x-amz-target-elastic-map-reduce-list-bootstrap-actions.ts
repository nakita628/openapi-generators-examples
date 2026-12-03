import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClusterIdSchema, ListBootstrapActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListBootstrapActionsRouter = t.router({
  postXAmzTargetElasticMapReduceListBootstrapActions: t.procedure
    .input(
      type({
        'Marker?': 'string',
        ClusterId: type(ClusterIdSchema).and(
          type('unknown').describe('The cluster identifier for the bootstrap actions to list.'),
        ),
      }),
    )
    .output(ListBootstrapActionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
