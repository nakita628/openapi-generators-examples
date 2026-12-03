import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  BackupInUseExceptionSchema,
  LimitExceededExceptionSchema,
  DeleteBackupOutputSchema,
  DeleteBackupInputSchema,
  BackupNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DeleteBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
  describeRoute({
    operationId: 'DeleteBackup',
    description:
      '<p>Deletes an existing backup of a table.</p> <p>You can call <code>DeleteBackup</code> at a maximum rate of 10 times per second.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteBackupOutputSchema)),
          },
        },
      },
      '480': {
        description: 'BackupNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BackupNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'BackupInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BackupInUseExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DeleteBackup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteBackupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
