import { Elysia } from 'elysia'
import {
  CustomRoutingDestinationDescriptionSchema,
  CustomRoutingDestinationDescriptionsSchema,
  CustomRoutingEndpointDescriptionSchema,
  CustomRoutingEndpointDescriptionsSchema,
  CustomRoutingEndpointGroupSchema,
  DescribeCustomRoutingEndpointGroupRequestSchema,
  DescribeCustomRoutingEndpointGroupResponseSchema,
  EndpointGroupNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  PortNumberSchema,
  ProtocolSchema,
  ProtocolsSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DescribecustomroutingendpointgroupModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Describecustomroutingendpointgroup = new Elysia()
  .model({
    CustomRoutingDestinationDescription: CustomRoutingDestinationDescriptionSchema,
    CustomRoutingDestinationDescriptions: CustomRoutingDestinationDescriptionsSchema,
    CustomRoutingEndpointDescription: CustomRoutingEndpointDescriptionSchema,
    CustomRoutingEndpointDescriptions: CustomRoutingEndpointDescriptionsSchema,
    CustomRoutingEndpointGroup: CustomRoutingEndpointGroupSchema,
    DescribeCustomRoutingEndpointGroupRequest: DescribeCustomRoutingEndpointGroupRequestSchema,
    DescribeCustomRoutingEndpointGroupResponse: DescribeCustomRoutingEndpointGroupResponseSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    PortNumber: PortNumberSchema,
    Protocol: ProtocolSchema,
    Protocols: ProtocolsSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DescribecustomroutingendpointgroupModel.DescribeCustomRoutingEndpointGroupHeaders,
      body: 'DescribeCustomRoutingEndpointGroupRequest',
      response: {
        200: 'DescribeCustomRoutingEndpointGroupResponse',
        480: 'InvalidArgumentException',
        481: 'EndpointGroupNotFoundException',
        482: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'Describe an endpoint group for a custom routing accelerator. ',
        operationId: 'DescribeCustomRoutingEndpointGroup',
      },
    },
  )
