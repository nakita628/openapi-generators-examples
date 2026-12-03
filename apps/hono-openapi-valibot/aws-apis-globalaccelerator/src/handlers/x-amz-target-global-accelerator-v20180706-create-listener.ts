import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  InvalidPortRangeExceptionSchema,
  CreateListenerResponseSchema,
  CreateListenerRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706CreateListenerHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener',
  describeRoute({
    operationId: 'CreateListener',
    description:
      'Create a listener to process inbound connections from clients to an accelerator. Connections arrive to assigned static IP addresses on a port, port range, or list of port ranges that you specify. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateListenerResponseSchema) } },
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
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.CreateListener'),
    }),
  ),
  validator('json', CreateListenerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
