import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TableNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ExportTableToPointInTimeOutputSchema,
  ExportTableToPointInTimeInputSchema,
  PointInTimeRecoveryUnavailableExceptionSchema,
  InvalidExportTimeExceptionSchema,
  ExportConflictExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810ExportTableToPointInTimeHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
  describeRoute({
    operationId: 'ExportTableToPointInTime',
    description:
      'Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExportTableToPointInTimeOutputSchema)),
          },
        },
      },
      '480': {
        description: 'TableNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TableNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'PointInTimeRecoveryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(PointInTimeRecoveryUnavailableExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidExportTimeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidExportTimeExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ExportConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExportConflictExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.ExportTableToPointInTime'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ExportTableToPointInTimeInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
