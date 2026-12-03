import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListenerNotFoundExceptionSchema,
  AssociatedEndpointGroupFoundExceptionSchema,
  DeleteListenerRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DeleteListenerHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener',
  describeRoute({
    operationId: 'DeleteListener',
    description: 'Delete a listener from an accelerator.',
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
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeleteListener'),
    }),
  ),
  validator('json', DeleteListenerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
