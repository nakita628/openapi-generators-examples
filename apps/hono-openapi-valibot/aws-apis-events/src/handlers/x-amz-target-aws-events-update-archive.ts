import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidEventPatternExceptionSchema,
  UpdateArchiveResponseSchema,
  UpdateArchiveRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsUpdateArchiveHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UpdateArchive',
  describeRoute({
    operationId: 'UpdateArchive',
    description: 'Updates the specified archive.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateArchiveResponseSchema) } },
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
      '484': {
        description: 'InvalidEventPatternException',
        content: { 'application/json': { schema: resolver(InvalidEventPatternExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSEvents.UpdateArchive'),
    }),
  ),
  validator('json', UpdateArchiveRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
