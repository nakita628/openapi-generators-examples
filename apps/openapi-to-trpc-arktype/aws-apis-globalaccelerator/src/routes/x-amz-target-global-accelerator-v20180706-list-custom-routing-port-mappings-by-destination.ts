import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GenericStringSchema,
  ListCustomRoutingPortMappingsByDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestination: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          EndpointId: type(GenericStringSchema).and(
            type('unknown').describe('The ID for the virtual private cloud (VPC) subnet.'),
          ),
          DestinationAddress: type(GenericStringSchema).and(
            type('unknown').describe(
              'The endpoint IP address in a virtual private cloud (VPC) subnet for which you want to receive back port mappings.',
            ),
          ),
        }),
      )
      .output(ListCustomRoutingPortMappingsByDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
