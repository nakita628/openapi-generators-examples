import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddCustomRoutingEndpointsResponseSchema,
  AddCustomRoutingEndpointsRequestSchema,
  EndpointAlreadyExistsExceptionSchema,
  EndpointGroupNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints',
  describeRoute({
    operationId: 'AddCustomRoutingEndpoints',
    description:
      '<p>Associate a virtual private cloud (VPC) subnet endpoint with your custom routing accelerator.</p> <p>The listener port range must be large enough to support the number of IP addresses that can be specified in your subnet. The number of ports required is: subnet size times the number of ports per destination EC2 instances. For example, a subnet defined as /24 requires a listener port range of at least 255 ports. </p> <p>Note: You must have enough remaining listener ports available to map to the subnet ports, or the call will fail with a LimitExceededException.</p> <p>By default, all destinations in a subnet in a custom routing accelerator cannot receive traffic. To enable all destinations to receive traffic, or to specify individual port mappings that can receive traffic, see the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_AllowCustomRoutingTraffic.html"> AllowCustomRoutingTraffic</a> operation.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AddCustomRoutingEndpointsResponseSchema) },
        },
      },
      '480': {
        description: 'EndpointAlreadyExistsException',
        content: { 'application/json': { schema: resolver(EndpointAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'EndpointGroupNotFoundException',
        content: { 'application/json': { schema: resolver(EndpointGroupNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '483': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.AddCustomRoutingEndpoints'),
    }),
  ),
  validator('json', AddCustomRoutingEndpointsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
