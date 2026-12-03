import { Elysia } from 'elysia'
import {
  CustomRoutingDestinationTrafficStateSchema,
  DestinationPortMappingSchema,
  DestinationPortMappingsSchema,
  EndpointNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidNextTokenExceptionSchema,
  IpAddressTypeSchema,
  ListCustomRoutingPortMappingsByDestinationRequestSchema,
  ListCustomRoutingPortMappingsByDestinationResponseSchema,
  PortMappingsMaxResultsSchema,
  PortNumberSchema,
  SocketAddressSchema,
  SocketAddressesSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsbydestinationModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Listcustomroutingportmappingsbydestination =
  new Elysia()
    .model({
      CustomRoutingDestinationTrafficState: CustomRoutingDestinationTrafficStateSchema,
      DestinationPortMapping: DestinationPortMappingSchema,
      DestinationPortMappings: DestinationPortMappingsSchema,
      EndpointNotFoundException: EndpointNotFoundExceptionSchema,
      GenericString: GenericStringSchema,
      InternalServiceErrorException: InternalServiceErrorExceptionSchema,
      InvalidArgumentException: InvalidArgumentExceptionSchema,
      InvalidNextTokenException: InvalidNextTokenExceptionSchema,
      IpAddressType: IpAddressTypeSchema,
      ListCustomRoutingPortMappingsByDestinationRequest:
        ListCustomRoutingPortMappingsByDestinationRequestSchema,
      ListCustomRoutingPortMappingsByDestinationResponse:
        ListCustomRoutingPortMappingsByDestinationResponseSchema,
      PortMappingsMaxResults: PortMappingsMaxResultsSchema,
      PortNumber: PortNumberSchema,
      SocketAddress: SocketAddressSchema,
      SocketAddresses: SocketAddressesSchema,
    })
    .post(
      '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsbydestinationModel.ListCustomRoutingPortMappingsByDestinationQuery,
        headers:
          XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsbydestinationModel.ListCustomRoutingPortMappingsByDestinationHeaders,
        body: 'ListCustomRoutingPortMappingsByDestinationRequest',
        response: {
          200: 'ListCustomRoutingPortMappingsByDestinationResponse',
          480: 'InvalidArgumentException',
          481: 'InvalidNextTokenException',
          482: 'EndpointNotFoundException',
          483: 'InternalServiceErrorException',
        },
        detail: {
          tags: [],
          description:
            'List the port mappings for a specific EC2 instance (destination) in a VPC subnet endpoint. The response is the mappings for one destination IP address. This is useful when your subnet endpoint has mappings that span multiple custom routing accelerators in your account, or for scenarios where you only want to list the port mappings for a specific destination instance.',
          operationId: 'ListCustomRoutingPortMappingsByDestination',
        },
      },
    )
