import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  StringSchema,
  AccessDeniedExceptionSchema,
  SendApiAssetResponseSchema,
} from '../components'

export const v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdHandler =
  new Hono().post(
    '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
    describeRoute({
      operationId: 'SendApiAsset',
      description:
        'This operation invokes an API Gateway API asset. The request is proxied to the provider’s API Gateway API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SendApiAssetResponseSchema) } },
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
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(v.object({ QueryStringParameters: v.record(v.string(), StringSchema) })),
    ),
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
        'x-amzn-dataexchange-asset-id': v.string(),
        'x-amzn-dataexchange-data-set-id': v.string(),
        'x-amzn-dataexchange-http-method': v.optional(v.string()),
        'x-amzn-dataexchange-path': v.optional(v.string()),
        'x-amzn-dataexchange-revision-id': v.string(),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Body: v.pipe(v.string(), v.description('The request body.')),
          'x-amzn-dataexchange-header-': v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
