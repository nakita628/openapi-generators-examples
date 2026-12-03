import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DbClusterResourceId: 'string',
        Action: "'DeleteDBClusterAutomatedBackup'",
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
      type({ Action: "'DeleteDBClusterAutomatedBackup'", Version: "'2014-10-31'" }),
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
