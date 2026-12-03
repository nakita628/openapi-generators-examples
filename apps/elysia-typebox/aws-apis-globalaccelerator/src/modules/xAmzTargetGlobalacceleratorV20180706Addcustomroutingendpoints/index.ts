import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddCustomRoutingEndpointsRequestSchema,
  AddCustomRoutingEndpointsResponseSchema,
  ConflictExceptionSchema,
  CustomRoutingEndpointConfigurationSchema,
  CustomRoutingEndpointConfigurationsSchema,
  CustomRoutingEndpointDescriptionSchema,
  CustomRoutingEndpointDescriptionsSchema,
  EndpointAlreadyExistsExceptionSchema,
  EndpointGroupNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706AddcustomroutingendpointsModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Addcustomroutingendpoints = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddCustomRoutingEndpointsRequest: AddCustomRoutingEndpointsRequestSchema,
    AddCustomRoutingEndpointsResponse: AddCustomRoutingEndpointsResponseSchema,
    ConflictException: ConflictExceptionSchema,
    CustomRoutingEndpointConfiguration: CustomRoutingEndpointConfigurationSchema,
    CustomRoutingEndpointConfigurations: CustomRoutingEndpointConfigurationsSchema,
    CustomRoutingEndpointDescription: CustomRoutingEndpointDescriptionSchema,
    CustomRoutingEndpointDescriptions: CustomRoutingEndpointDescriptionsSchema,
    EndpointAlreadyExistsException: EndpointAlreadyExistsExceptionSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706AddcustomroutingendpointsModel.AddCustomRoutingEndpointsHeaders,
      body: 'AddCustomRoutingEndpointsRequest',
      response: {
        200: 'AddCustomRoutingEndpointsResponse',
        480: 'EndpointAlreadyExistsException',
        481: 'EndpointGroupNotFoundException',
        482: 'InternalServiceErrorException',
        483: 'InvalidArgumentException',
        484: 'LimitExceededException',
        485: 'AccessDeniedException',
        486: 'ConflictException',
      },
      detail: {
        tags: [],
        description:
          '<p>Associate a virtual private cloud (VPC) subnet endpoint with your custom routing accelerator.</p> <p>The listener port range must be large enough to support the number of IP addresses that can be specified in your subnet. The number of ports required is: subnet size times the number of ports per destination EC2 instances. For example, a subnet defined as /24 requires a listener port range of at least 255 ports. </p> <p>Note: You must have enough remaining listener ports available to map to the subnet ports, or the call will fail with a LimitExceededException.</p> <p>By default, all destinations in a subnet in a custom routing accelerator cannot receive traffic. To enable all destinations to receive traffic, or to specify individual port mappings that can receive traffic, see the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_AllowCustomRoutingTraffic.html"> AllowCustomRoutingTraffic</a> operation.</p>',
        operationId: 'AddCustomRoutingEndpoints',
      },
    },
  )
