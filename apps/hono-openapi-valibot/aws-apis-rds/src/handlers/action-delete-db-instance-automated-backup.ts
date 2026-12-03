import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DbiResourceId: v.optional(v.string()),
        DBInstanceAutomatedBackupsArn: v.optional(v.string()),
        Action: v.literal('DeleteDBInstanceAutomatedBackup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
      v.object({
        Action: v.literal('DeleteDBInstanceAutomatedBackup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
