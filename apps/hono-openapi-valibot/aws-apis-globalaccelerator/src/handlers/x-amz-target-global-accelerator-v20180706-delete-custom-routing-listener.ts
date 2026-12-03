import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
  DeleteCustomRoutingListenerRequestSchema,
  AssociatedEndpointGroupFoundExceptionSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener',
    describeRoute({
      operationId: 'DeleteCustomRoutingListener',
      description: 'Delete a listener for a custom routing accelerator.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '481': {
          description: 'ListenerNotFoundException',
          content: { 'application/json': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AssociatedEndpointGroupFoundException',
          content: {
            'application/json': { schema: resolver(AssociatedEndpointGroupFoundExceptionSchema) },
          },
        },
        '483': {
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
        'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeleteCustomRoutingListener'),
      }),
    ),
    validator('json', DeleteCustomRoutingListenerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
