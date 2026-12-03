import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({ QueryStringParameters: z.record(z.string(), StringSchema).exactOptional() }),
    ),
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
        'x-amzn-dataexchange-asset-id': z.string(),
        'x-amzn-dataexchange-data-set-id': z.string(),
        'x-amzn-dataexchange-http-method': z.string().exactOptional(),
        'x-amzn-dataexchange-path': z.string().exactOptional(),
        'x-amzn-dataexchange-revision-id': z.string(),
      }),
    ),
    validator(
      'json',
      z.object({
        Body: z.string().meta({ description: 'The request body.' }).exactOptional(),
        'x-amzn-dataexchange-header-': z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
