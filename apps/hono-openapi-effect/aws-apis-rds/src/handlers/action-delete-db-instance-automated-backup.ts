import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeleteDBInstanceAutomatedBackupResultSchema,
  InvalidDBInstanceAutomatedBackupStateFaultSchema,
  DBInstanceAutomatedBackupNotFoundFaultSchema,
} from '../components'

export const actionDeleteDbInstanceAutomatedBackupHandler = new Hono()
  .get(
    '/#Action=DeleteDBInstanceAutomatedBackup',
    describeRoute({
      operationId: 'GET_DeleteDBInstanceAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteDBInstanceAutomatedBackupResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidDBInstanceAutomatedBackupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidDBInstanceAutomatedBackupStateFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'DBInstanceAutomatedBackupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DBInstanceAutomatedBackupNotFoundFaultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DbiResourceId: Schema.optionalKey(Schema.String),
          DBInstanceAutomatedBackupsArn: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DeleteDBInstanceAutomatedBackup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteDBInstanceAutomatedBackup',
    describeRoute({
      operationId: 'POST_DeleteDBInstanceAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteDBInstanceAutomatedBackupResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidDBInstanceAutomatedBackupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidDBInstanceAutomatedBackupStateFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'DBInstanceAutomatedBackupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DBInstanceAutomatedBackupNotFoundFaultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBInstanceAutomatedBackup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
