import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSEvents.CancelReplay'),
    }),
  ),
  validator('json', CancelReplayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
