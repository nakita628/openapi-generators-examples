import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  CancelReplayResponseSchema,
  CancelReplayRequestSchema,
  IllegalStatusExceptionSchema,
} from '../components'

export const xAmzTargetAwsEventsCancelReplayHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CancelReplay',
  describeRoute({
    operationId: 'CancelReplay',
    description: 'Cancels the specified replay.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelReplayResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'IllegalStatusException',
        content: { 'application/json': { schema: resolver(IllegalStatusExceptionSchema) } },
      },
      '483': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSEvents.CancelReplay'),
    }),
  ),
  validator('json', CancelReplayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
