import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  DescribeCustomRoutingAcceleratorResponseSchema,
  DescribeCustomRoutingAcceleratorRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    describeRoute({
      operationId: 'DescribeCustomRoutingAccelerator',
      description: 'Describe a custom routing accelerator. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeCustomRoutingAcceleratorResponseSchema),
            },
          },
        },
        '480': {
          description: 'AcceleratorNotFoundException',
          content: { 'application/json': { schema: resolver(AcceleratorNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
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
        'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator'),
      }),
    ),
    validator('json', DescribeCustomRoutingAcceleratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
