import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeCacheOutputSchema,
  DescribeCacheInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeCacheHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeCache',
  describeRoute({
    operationId: 'DescribeCache',
    description:
      '<p>Returns information about the cache of a gateway. This operation is only supported in the cached volume, tape, and file gateway types.</p> <p>The response includes disk IDs that are configured as cache, and it includes the amount of cache allocated and used.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeCacheOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidGatewayRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StorageGateway_20130630.DescribeCache'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeCacheInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
