import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  DeleteFileCacheResponseSchema,
  DeleteFileCacheRequestSchema,
  FileCacheNotFoundSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteFileCacheHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteFileCache',
  describeRoute({
    operationId: 'DeleteFileCache',
    description:
      '<p>Deletes an Amazon File Cache resource. After deletion, the cache no longer exists, and its data is gone.</p> <p>The <code>DeleteFileCache</code> operation returns while the cache has the <code>DELETING</code> status. You can check the cache deletion status by calling the <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_DescribeFileCaches.html">DescribeFileCaches</a> operation, which returns a list of caches in your account. If you pass the cache ID for a deleted cache, the <code>DescribeFileCaches</code> operation returns a <code>FileCacheNotFound</code> error.</p> <important> <p>The data in a deleted cache is also deleted and can\'t be recovered by any means.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteFileCacheResponseSchema)),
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
        description: 'IncompatibleParameterError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
          },
        },
      },
      '482': {
        description: 'FileCacheNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FileCacheNotFoundSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLimitExceededSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.DeleteFileCache'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteFileCacheRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
