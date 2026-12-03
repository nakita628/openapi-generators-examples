import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  PutTelemetryRecordsResultSchema,
  TelemetryRecordSchema,
} from '../components'

export const telemetryRecordsHandler = new Hono().post(
  '/TelemetryRecords',
  describeRoute({
    operationId: 'PutTelemetryRecords',
    description: 'Used by the Amazon Web Services X-Ray daemon to upload telemetry.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutTelemetryRecordsResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ThrottledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottledExceptionSchema)),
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
        TelemetryRecords: Schema.Array(TelemetryRecordSchema).annotate({ description: '<p/>' }),
        EC2InstanceId: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ description: '<p/>' }),
        ),
        Hostname: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: '<p/>' }),
        ),
        ResourceARN: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({ description: '<p/>' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
