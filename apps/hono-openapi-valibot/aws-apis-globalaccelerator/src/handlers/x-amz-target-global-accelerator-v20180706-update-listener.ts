import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListenerNotFoundExceptionSchema,
  InvalidPortRangeExceptionSchema,
  UpdateListenerResponseSchema,
  UpdateListenerRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706UpdateListenerHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener',
  describeRoute({
    operationId: 'UpdateListener',
    description: 'Update a listener. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateListenerResponseSchema) } },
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
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.UpdateListener'),
    }),
  ),
  validator('json', UpdateListenerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
