import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DeleteBandwidthRateLimitOutputSchema,
  DeleteBandwidthRateLimitInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DeleteBandwidthRateLimitHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit',
  describeRoute({
    operationId: 'DeleteBandwidthRateLimit',
    description:
      'Deletes the bandwidth rate limits of a gateway. You can delete either the upload and download bandwidth rate limit, or you can delete both. If you delete only one of the limits, the other limit remains unchanged. To specify which gateway to work with, use the Amazon Resource Name (ARN) of the gateway in your request. This operation is supported only for the stored volume, cached volume, and tape gateway types.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteBandwidthRateLimitOutputSchema)),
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
        'x-amz-target': Schema.Literal('StorageGateway_20130630.DeleteBandwidthRateLimit'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteBandwidthRateLimitInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
