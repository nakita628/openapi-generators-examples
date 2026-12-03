import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'text/xml': { schema: resolver(DeleteDBInstanceAutomatedBackupResultSchema) },
          },
        },
        '480': {
          description: 'InvalidDBInstanceAutomatedBackupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidDBInstanceAutomatedBackupStateFaultSchema) },
          },
        },
        '481': {
          description: 'DBInstanceAutomatedBackupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(DBInstanceAutomatedBackupNotFoundFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'DbiResourceId?': 'string',
        'DBInstanceAutomatedBackupsArn?': 'string',
        Action: "'DeleteDBInstanceAutomatedBackup'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
            'text/xml': { schema: resolver(DeleteDBInstanceAutomatedBackupResultSchema) },
          },
        },
        '480': {
          description: 'InvalidDBInstanceAutomatedBackupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidDBInstanceAutomatedBackupStateFaultSchema) },
          },
        },
        '481': {
          description: 'DBInstanceAutomatedBackupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(DBInstanceAutomatedBackupNotFoundFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteDBInstanceAutomatedBackup'", Version: "'2014-10-31'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
