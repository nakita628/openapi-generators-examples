import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  GetClassificationScopeResponseSchema,
  ListClassificationScopesResponseSchema,
  UpdateClassificationScopeResponseSchema,
  S3ClassificationScopeExclusionUpdateSchema,
} from '../components'

export const classificationScopesHandler = new Hono()
  .get(
    '/classification-scopes/:id',
    describeRoute({
      operationId: 'GetClassificationScope',
      description: 'Retrieves the classification scope settings for an account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetClassificationScopeResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/classification-scopes/:id',
    describeRoute({
      operationId: 'UpdateClassificationScope',
      description: 'Updates the classification scope settings for an account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateClassificationScopeResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          s3: v.pipe(
            v.partial(
              v.object({
                excludes: v.intersect([
                  S3ClassificationScopeExclusionUpdateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The names of the S3 buckets to add or remove from the list.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification-scopes',
    describeRoute({
      operationId: 'ListClassificationScopes',
      description:
        'Retrieves a subset of information about the classification scope for an account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListClassificationScopesResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ name: v.string(), nextToken: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
