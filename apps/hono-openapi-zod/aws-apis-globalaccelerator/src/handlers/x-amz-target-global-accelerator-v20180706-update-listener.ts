import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.UpdateListener'),
    }),
  ),
  validator('json', UpdateListenerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
