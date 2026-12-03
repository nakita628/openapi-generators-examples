import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        DbiResourceId: z.string().exactOptional(),
        DBInstanceAutomatedBackupsArn: z.string().exactOptional(),
        Action: z.literal('DeleteDBInstanceAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
      z.object({
        Action: z.literal('DeleteDBInstanceAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
