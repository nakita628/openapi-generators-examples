import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ConflictExceptionSchema,
  DeleteQuerySuggestionsBlockListRequestSchema,
} from '../components'

export const xAmzTargetAwsKendraFrontendServiceDeleteQuerySuggestionsBlockListHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList',
    describeRoute({
      operationId: 'DeleteQuerySuggestionsBlockList',
      description:
        '<p>Deletes a block list used for query suggestions for an index.</p> <p>A deleted block list might not take effect right away. Amazon Kendra needs to refresh the entire suggestions list to add back the queries that were previously blocked.</p> <p> <code>DeleteQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        'x-amz-target': "'AWSKendraFrontendService.DeleteQuerySuggestionsBlockList'",
      }),
    ),
    validator('json', DeleteQuerySuggestionsBlockListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
