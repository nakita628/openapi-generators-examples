import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  UnsupportedOperationSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  MissingFileCacheConfigurationSchema,
  FileCacheNotFoundSchema,
  UpdateFileCacheResponseSchema,
  UpdateFileCacheRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateFileCacheHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateFileCache',
  describeRoute({
    operationId: 'UpdateFileCache',
    description:
      'Updates the configuration of an existing Amazon File Cache resource. You can update multiple properties in a single request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateFileCacheResponseSchema)),
          },
        },
      },
      '480': {
        description: 'BadRequest',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
        },
      },
      '481': {
        description: 'UnsupportedOperation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationSchema)),
          },
        },
      },
      '482': {
        description: 'IncompatibleParameterError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '484': {
        description: 'FileCacheNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FileCacheNotFoundSchema)),
          },
        },
      },
      '485': {
        description: 'MissingFileCacheConfiguration',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MissingFileCacheConfigurationSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLimitExceededSchema)),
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
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.UpdateFileCache'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateFileCacheRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
