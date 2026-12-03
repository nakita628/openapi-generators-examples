import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UninitializedAccountExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ValidationExceptionSchema,
  StartExportResponseSchema,
} from '../components'

export const startExportHandler = new Hono().post(
  '/StartExport',
  describeRoute({
    operationId: 'StartExport',
    description: 'Start export.',
    responses: {
      '202': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartExportResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UninitializedAccountExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        s3Bucket: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9.\-_]{1,255}$/)).annotate({
          description: 'Start export request s3 bucket.',
        }),
        s3BucketOwner: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[0-9]{12,}/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ).annotate({ description: 'Start export request s3 bucket owner.' }),
        ),
        s3Key: Schema.String.check(Schema.isPattern(/^[^\x00]{1,1020}\.csv$/)).annotate({
          description: 'Start export request s3key.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
