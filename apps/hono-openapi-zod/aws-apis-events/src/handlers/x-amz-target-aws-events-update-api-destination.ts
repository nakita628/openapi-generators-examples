import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  LimitExceededExceptionSchema,
  UpdateApiDestinationResponseSchema,
  UpdateApiDestinationRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsUpdateApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UpdateApiDestination',
  describeRoute({
    operationId: 'UpdateApiDestination',
    description: 'Updates an API destination.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateApiDestinationResponseSchema) } },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': z.literal('AWSEvents.UpdateApiDestination'),
    }),
  ),
  validator('json', UpdateApiDestinationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
