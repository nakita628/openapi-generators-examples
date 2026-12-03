import { Elysia } from 'elysia'
import {
  CustomRoutingDestinationDescriptionSchema,
  CustomRoutingDestinationDescriptionsSchema,
  CustomRoutingEndpointDescriptionSchema,
  CustomRoutingEndpointDescriptionsSchema,
  CustomRoutingEndpointGroupSchema,
  CustomRoutingEndpointGroupsSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCustomRoutingEndpointGroupsRequestSchema,
  ListCustomRoutingEndpointGroupsResponseSchema,
  ListenerNotFoundExceptionSchema,
  MaxResultsSchema,
  PortNumberSchema,
  ProtocolSchema,
  ProtocolsSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706ListcustomroutingendpointgroupsModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Listcustomroutingendpointgroups = new Elysia()
  .model({
    CustomRoutingDestinationDescription: CustomRoutingDestinationDescriptionSchema,
    CustomRoutingDestinationDescriptions: CustomRoutingDestinationDescriptionsSchema,
    CustomRoutingEndpointDescription: CustomRoutingEndpointDescriptionSchema,
    CustomRoutingEndpointDescriptions: CustomRoutingEndpointDescriptionsSchema,
    CustomRoutingEndpointGroup: CustomRoutingEndpointGroupSchema,
    CustomRoutingEndpointGroups: CustomRoutingEndpointGroupsSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListCustomRoutingEndpointGroupsRequest: ListCustomRoutingEndpointGroupsRequestSchema,
    ListCustomRoutingEndpointGroupsResponse: ListCustomRoutingEndpointGroupsResponseSchema,
    ListenerNotFoundException: ListenerNotFoundExceptionSchema,
    MaxResults: MaxResultsSchema,
    PortNumber: PortNumberSchema,
    Protocol: ProtocolSchema,
    Protocols: ProtocolsSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetGlobalacceleratorV20180706ListcustomroutingendpointgroupsModel.ListCustomRoutingEndpointGroupsQuery,
      headers:
        XAmzTargetGlobalacceleratorV20180706ListcustomroutingendpointgroupsModel.ListCustomRoutingEndpointGroupsHeaders,
      body: 'ListCustomRoutingEndpointGroupsRequest',
      response: {
        200: 'ListCustomRoutingEndpointGroupsResponse',
        480: 'ListenerNotFoundException',
        481: 'InvalidNextTokenException',
        482: 'InvalidArgumentException',
        483: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description:
          'List the endpoint groups that are associated with a listener for a custom routing accelerator. ',
        operationId: 'ListCustomRoutingEndpointGroups',
      },
    },
  )
