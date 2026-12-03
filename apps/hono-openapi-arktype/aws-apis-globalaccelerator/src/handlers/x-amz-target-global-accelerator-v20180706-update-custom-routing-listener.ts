import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListenerNotFoundExceptionSchema,
  InvalidPortRangeExceptionSchema,
  UpdateCustomRoutingListenerResponseSchema,
  UpdateCustomRoutingListenerRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener',
    describeRoute({
      operationId: 'UpdateCustomRoutingListener',
      description: 'Update a listener for a custom routing accelerator. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateCustomRoutingListenerResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '481': {
          description: 'InvalidPortRangeException',
          content: { 'application/json': { schema: resolver(InvalidPortRangeExceptionSchema) } },
        },
        '482': {
          description: 'ListenerNotFoundException',
          content: { 'application/json': { schema: resolver(ListenerNotFoundExceptionSchema) } },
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'GlobalAccelerator_V20180706.UpdateCustomRoutingListener'",
      }),
    ),
    validator('json', UpdateCustomRoutingListenerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
