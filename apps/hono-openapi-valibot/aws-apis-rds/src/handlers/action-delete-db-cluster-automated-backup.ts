import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteDBClusterAutomatedBackupResultSchema,
  InvalidDBClusterAutomatedBackupStateFaultSchema,
  DBClusterAutomatedBackupNotFoundFaultSchema,
} from '../components'

export const actionDeleteDbClusterAutomatedBackupHandler = new Hono()
  .get(
    '/#Action=DeleteDBClusterAutomatedBackup',
    describeRoute({
      operationId: 'GET_DeleteDBClusterAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBClusterAutomatedBackupResultSchema) } },
        },
        '480': {
          description: 'InvalidDBClusterAutomatedBackupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidDBClusterAutomatedBackupStateFaultSchema) },
          },
        },
        '481': {
          description: 'DBClusterAutomatedBackupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(DBClusterAutomatedBackupNotFoundFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DbClusterResourceId: v.string(),
        Action: v.literal('DeleteDBClusterAutomatedBackup'),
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
    '/#Action=DeleteDBClusterAutomatedBackup',
    describeRoute({
      operationId: 'POST_DeleteDBClusterAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteDBClusterAutomatedBackupResultSchema) } },
        },
        '480': {
          description: 'InvalidDBClusterAutomatedBackupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidDBClusterAutomatedBackupStateFaultSchema) },
          },
        },
        '481': {
          description: 'DBClusterAutomatedBackupNotFoundFault',
          content: {
            'text/xml': { schema: resolver(DBClusterAutomatedBackupNotFoundFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DeleteDBClusterAutomatedBackup'),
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
