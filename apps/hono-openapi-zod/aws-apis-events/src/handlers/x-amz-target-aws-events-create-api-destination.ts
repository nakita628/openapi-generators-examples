import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  CreateApiDestinationResponseSchema,
  CreateApiDestinationRequestSchema,
  ResourceAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAwsEventsCreateApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateApiDestination',
  describeRoute({
    operationId: 'CreateApiDestination',
    description:
      'Creates an API destination, which is an HTTP invocation endpoint configured as a target for events.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateApiDestinationResponseSchema) } },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSEvents.CreateApiDestination'),
    }),
  ),
  validator('json', CreateApiDestinationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
