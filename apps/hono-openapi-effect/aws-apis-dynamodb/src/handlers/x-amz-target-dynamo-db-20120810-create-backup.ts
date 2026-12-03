import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  CreateBackupOutputSchema,
  CreateBackupInputSchema,
  TableNotFoundExceptionSchema,
  TableInUseExceptionSchema,
  ContinuousBackupsUnavailableExceptionSchema,
  BackupInUseExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810CreateBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.CreateBackup',
  describeRoute({
    operationId: 'CreateBackup',
    description:
      '<p>Creates a backup for an existing table.</p> <p> Each time you create an on-demand backup, the entire table data is backed up. There is no limit to the number of on-demand backups that can be taken. </p> <p> When you create an on-demand backup, a time marker of the request is cataloged, and the backup is created asynchronously, by applying all changes until the time of the request to the last full table snapshot. Backup requests are processed instantaneously and become available for restore within minutes. </p> <p>You can call <code>CreateBackup</code> at a maximum rate of 50 times per second.</p> <p>All backups in DynamoDB work without consuming any provisioned throughput on the table.</p> <p> If you submit a backup request on 2018-12-14 at 14:25:00, the backup is guaranteed to contain all data committed to the table up to 14:24:00, and data committed after 14:26:00 will not be. The backup might contain data modifications made between 14:24:00 and 14:26:00. On-demand backup does not support causal consistency. </p> <p> Along with data, the following are also included on the backups: </p> <ul> <li> <p>Global secondary indexes (GSIs)</p> </li> <li> <p>Local secondary indexes (LSIs)</p> </li> <li> <p>Streams</p> </li> <li> <p>Provisioned read and write capacity</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateBackupOutputSchema)),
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
        description: 'TableInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TableInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ContinuousBackupsUnavailableException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ContinuousBackupsUnavailableExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.CreateBackup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateBackupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
