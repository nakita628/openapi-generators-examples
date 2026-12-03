import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TableNotFoundExceptionSchema,
  DescribeContinuousBackupsOutputSchema,
  DescribeContinuousBackupsInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeContinuousBackupsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
  describeRoute({
    operationId: 'DescribeContinuousBackups',
    description:
      '<p>Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> After continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p> <p>You can call <code>DescribeContinuousBackups</code> at a maximum rate of 10 times per second.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeContinuousBackupsOutputSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DescribeContinuousBackups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeContinuousBackupsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
