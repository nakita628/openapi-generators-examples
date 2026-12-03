import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArgumentExceptionSchema,
  InternalServiceErrorSchema,
  NotAuthorizedExceptionSchema,
  GetResourceMetadataResponseSchema,
  GetResourceMetadataRequestSchema,
} from '../components'

export const xAmzTargetPerformanceInsightsv20180227GetResourceMetadataHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
  describeRoute({
    operationId: 'GetResourceMetadata',
    description:
      'Retrieve the metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetResourceMetadataResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServiceError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorSchema)),
          },
        },
      },
      '482': {
        description: 'NotAuthorizedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PerformanceInsightsv20180227.GetResourceMetadata'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetResourceMetadataRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
