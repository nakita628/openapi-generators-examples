import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericStringSchema, ListCustomRoutingEndpointGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ListenerArn: type(GenericStringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the listener to list endpoint groups for.',
          ),
        ),
      }),
    )
    .output(ListCustomRoutingEndpointGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
