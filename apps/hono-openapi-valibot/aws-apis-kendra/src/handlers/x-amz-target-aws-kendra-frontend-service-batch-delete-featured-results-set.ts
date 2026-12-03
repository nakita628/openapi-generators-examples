import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  BatchDeleteFeaturedResultsSetResponseSchema,
  BatchDeleteFeaturedResultsSetRequestSchema,
} from '../components'

export const xAmzTargetAwsKendraFrontendServiceBatchDeleteFeaturedResultsSetHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet',
    describeRoute({
      operationId: 'BatchDeleteFeaturedResultsSet',
      description:
        "Removes one or more sets of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(BatchDeleteFeaturedResultsSetResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        'x-amz-target': v.literal('AWSKendraFrontendService.BatchDeleteFeaturedResultsSet'),
      }),
    ),
    validator('json', BatchDeleteFeaturedResultsSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
