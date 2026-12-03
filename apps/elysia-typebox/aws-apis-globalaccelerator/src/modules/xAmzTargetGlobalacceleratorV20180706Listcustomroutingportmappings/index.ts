import { Elysia } from 'elysia'
import {
  AcceleratorNotFoundExceptionSchema,
  CustomRoutingDestinationTrafficStateSchema,
  CustomRoutingProtocolSchema,
  CustomRoutingProtocolsSchema,
  EndpointGroupNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCustomRoutingPortMappingsRequestSchema,
  ListCustomRoutingPortMappingsResponseSchema,
  PortMappingSchema,
  PortMappingsSchema,
  PortMappingsMaxResultsSchema,
  PortNumberSchema,
  SocketAddressSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Listcustomroutingportmappings = new Elysia()
  .model({
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    CustomRoutingDestinationTrafficState: CustomRoutingDestinationTrafficStateSchema,
    CustomRoutingProtocol: CustomRoutingProtocolSchema,
    CustomRoutingProtocols: CustomRoutingProtocolsSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListCustomRoutingPortMappingsRequest: ListCustomRoutingPortMappingsRequestSchema,
    ListCustomRoutingPortMappingsResponse: ListCustomRoutingPortMappingsResponseSchema,
    PortMapping: PortMappingSchema,
    PortMappings: PortMappingsSchema,
    PortMappingsMaxResults: PortMappingsMaxResultsSchema,
    PortNumber: PortNumberSchema,
    SocketAddress: SocketAddressSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsModel.ListCustomRoutingPortMappingsQuery,
      headers:
        XAmzTargetGlobalacceleratorV20180706ListcustomroutingportmappingsModel.ListCustomRoutingPortMappingsHeaders,
      body: 'ListCustomRoutingPortMappingsRequest',
      response: {
        200: 'ListCustomRoutingPortMappingsResponse',
        480: 'InvalidArgumentException',
        481: 'InvalidNextTokenException',
        482: 'EndpointGroupNotFoundException',
        483: 'AcceleratorNotFoundException',
        484: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description:
          "<p>Provides a complete mapping from the public accelerator IP address and port to destination EC2 instance IP addresses and ports in the virtual public cloud (VPC) subnet endpoint for a custom routing accelerator. For each subnet endpoint that you add, Global Accelerator creates a new static port mapping for the accelerator. The port mappings don't change after Global Accelerator generates them, so you can retrieve and cache the full mapping on your servers. </p> <p>If you remove a subnet from your accelerator, Global Accelerator removes (reclaims) the port mappings. If you add a subnet to your accelerator, Global Accelerator creates new port mappings (the existing ones don't change). If you add or remove EC2 instances in your subnet, the port mappings don't change, because the mappings are created when you add the subnet to Global Accelerator.</p> <p>The mappings also include a flag for each destination denoting which destination IP addresses and ports are allowed or denied traffic.</p>",
        operationId: 'ListCustomRoutingPortMappings',
      },
    },
  )
