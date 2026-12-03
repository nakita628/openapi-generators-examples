import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EndpointGroupNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  DescribeCustomRoutingEndpointGroupResponseSchema,
  DescribeCustomRoutingEndpointGroupRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup',
    describeRoute({
      operationId: 'DescribeCustomRoutingEndpointGroup',
      description: 'Describe an endpoint group for a custom routing accelerator. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeCustomRoutingEndpointGroupResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '481': {
          description: 'EndpointGroupNotFoundException',
          content: {
            'application/json': { schema: resolver(EndpointGroupNotFoundExceptionSchema) },
          },
        },
        '482': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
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
        'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup'),
      }),
    ),
    validator('json', DescribeCustomRoutingEndpointGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
