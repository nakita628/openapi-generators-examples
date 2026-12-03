import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  BackupNotFoundExceptionSchema,
  DescribeBackupOutputSchema,
  DescribeBackupInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
  describeRoute({
    operationId: 'DescribeBackup',
    description:
      '<p>Describes an existing backup of a table.</p> <p>You can call <code>DescribeBackup</code> at a maximum rate of 10 times per second.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeBackupOutputSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DescribeBackup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeBackupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
