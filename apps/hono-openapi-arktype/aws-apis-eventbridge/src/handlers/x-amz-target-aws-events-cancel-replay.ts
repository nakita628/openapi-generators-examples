import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSEvents.CancelReplay'",
    }),
  ),
  validator('json', CancelReplayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
