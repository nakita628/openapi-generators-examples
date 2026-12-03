import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  InvalidPortRangeExceptionSchema,
  CreateCustomRoutingListenerResponseSchema,
  CreateCustomRoutingListenerRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener',
    describeRoute({
      operationId: 'CreateCustomRoutingListener',
      description:
        'Create a listener to process inbound connections from clients to a custom routing accelerator. Connections arrive to assigned static IP addresses on the port range that you specify. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateCustomRoutingListenerResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '481': {
          description: 'AcceleratorNotFoundException',
          content: { 'application/json': { schema: resolver(AcceleratorNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidPortRangeException',
          content: { 'application/json': { schema: resolver(InvalidPortRangeExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
        'x-amz-target': z.literal('GlobalAccelerator_V20180706.CreateCustomRoutingListener'),
      }),
    ),
    validator('json', CreateCustomRoutingListenerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
