import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TableNotFoundExceptionSchema,
  TableInUseExceptionSchema,
  LimitExceededExceptionSchema,
  PointInTimeRecoveryUnavailableExceptionSchema,
  TableAlreadyExistsExceptionSchema,
  RestoreTableToPointInTimeOutputSchema,
  RestoreTableToPointInTimeInputSchema,
  InvalidRestoreTimeExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810RestoreTableToPointInTimeHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime',
  describeRoute({
    operationId: 'RestoreTableToPointInTime',
    description:
      '<p>Restores the specified table to the specified point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. You can restore your table to any point in time during the last 35 days. Any number of users can execute up to 4 concurrent restores (any type of restore) in a given account. </p> <p> When you restore using point in time recovery, DynamoDB restores your table data to the state based on the selected date and time (day:hour:minute:second) to a new table. </p> <p> Along with data, the following are also included on the new restored table using point in time recovery: </p> <ul> <li> <p>Global secondary indexes (GSIs)</p> </li> <li> <p>Local secondary indexes (LSIs)</p> </li> <li> <p>Provisioned read and write capacity</p> </li> <li> <p>Encryption settings</p> <important> <p> All these settings come from the current settings of the source table at the time of restore. </p> </important> </li> </ul> <p>You must manually set up the following on the restored table:</p> <ul> <li> <p>Auto scaling policies</p> </li> <li> <p>IAM policies</p> </li> <li> <p>Amazon CloudWatch metrics and alarms</p> </li> <li> <p>Tags</p> </li> <li> <p>Stream settings</p> </li> <li> <p>Time to Live (TTL) settings</p> </li> <li> <p>Point in time recovery settings</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestoreTableToPointInTimeOutputSchema)),
          },
        },
      },
      '480': {
        description: 'TableAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TableAlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TableNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TableNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TableInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TableInUseExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidRestoreTimeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRestoreTimeExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'PointInTimeRecoveryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(PointInTimeRecoveryUnavailableExceptionSchema),
            ),
          },
        },
      },
      '486': {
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.RestoreTableToPointInTime'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RestoreTableToPointInTimeInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
