import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TableInUseExceptionSchema,
  BackupInUseExceptionSchema,
  LimitExceededExceptionSchema,
  BackupNotFoundExceptionSchema,
  RestoreTableFromBackupOutputSchema,
  RestoreTableFromBackupInputSchema,
  TableAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810RestoreTableFromBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
  describeRoute({
    operationId: 'RestoreTableFromBackup',
    description:
      '<p>Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. </p> <p>You can call <code>RestoreTableFromBackup</code> at a maximum rate of 10 times per second.</p> <p>You must manually set up the following on the restored table:</p> <ul> <li> <p>Auto scaling policies</p> </li> <li> <p>IAM policies</p> </li> <li> <p>Amazon CloudWatch metrics and alarms</p> </li> <li> <p>Tags</p> </li> <li> <p>Stream settings</p> </li> <li> <p>Time to Live (TTL) settings</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestoreTableFromBackupOutputSchema)),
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
        description: 'TableInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TableInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'BackupNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BackupNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'BackupInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BackupInUseExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.RestoreTableFromBackup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RestoreTableFromBackupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
