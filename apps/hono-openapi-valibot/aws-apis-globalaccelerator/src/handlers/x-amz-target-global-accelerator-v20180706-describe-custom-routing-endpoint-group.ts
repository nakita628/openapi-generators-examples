import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup'),
      }),
    ),
    validator('json', DescribeCustomRoutingEndpointGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
