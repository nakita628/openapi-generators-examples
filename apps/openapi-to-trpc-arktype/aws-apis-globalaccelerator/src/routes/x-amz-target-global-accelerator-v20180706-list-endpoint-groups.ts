import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericStringSchema, ListEndpointGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ListenerArn: type(GenericStringSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
        ),
      }),
    )
    .output(ListEndpointGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
