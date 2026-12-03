import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GlobalAccelerator_V20180706.DeleteListener'",
    }),
  ),
  validator('json', DeleteListenerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
