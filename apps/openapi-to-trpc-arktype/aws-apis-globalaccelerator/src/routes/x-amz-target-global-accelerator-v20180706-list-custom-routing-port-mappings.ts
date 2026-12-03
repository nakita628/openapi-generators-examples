import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericStringSchema, ListCustomRoutingPortMappingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappings: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AcceleratorArn: type(GenericStringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the accelerator to list the custom routing port mappings for.',
          ),
        ),
        'EndpointGroupArn?': type(GenericStringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the endpoint group to list the custom routing port mappings for.',
          ),
        ),
      }),
    )
    .output(ListCustomRoutingPortMappingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
