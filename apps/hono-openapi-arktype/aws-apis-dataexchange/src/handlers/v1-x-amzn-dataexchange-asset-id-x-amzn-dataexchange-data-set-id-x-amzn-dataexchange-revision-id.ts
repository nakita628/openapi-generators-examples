import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'QueryStringParameters?': type({ '[string]': StringSchema }) })),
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
        'x-amzn-dataexchange-asset-id': 'string',
        'x-amzn-dataexchange-data-set-id': 'string',
        'x-amzn-dataexchange-http-method?': 'string',
        'x-amzn-dataexchange-path?': 'string',
        'x-amzn-dataexchange-revision-id': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'Body?': type('string').describe('The request body.'),
        'x-amzn-dataexchange-header-?': type({ '[string]': StringSchema }).describe(
          'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
