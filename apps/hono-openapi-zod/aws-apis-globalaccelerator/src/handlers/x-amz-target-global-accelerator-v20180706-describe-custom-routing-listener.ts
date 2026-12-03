import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
  DescribeCustomRoutingListenerResponseSchema,
  DescribeCustomRoutingListenerRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    describeRoute({
      operationId: 'DescribeCustomRoutingListener',
      description: 'The description of a listener for a custom routing accelerator.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeCustomRoutingListenerResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '481': {
          description: 'ListenerNotFoundException',
          content: { 'application/json': { schema: resolver(ListenerNotFoundExceptionSchema) } },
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
        'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingListener'),
      }),
    ),
    validator('json', DescribeCustomRoutingListenerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
