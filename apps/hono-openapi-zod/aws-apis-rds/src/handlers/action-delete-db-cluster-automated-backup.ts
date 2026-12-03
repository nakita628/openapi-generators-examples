import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        DbClusterResourceId: z.string(),
        Action: z.literal('DeleteDBClusterAutomatedBackup'),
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
      z.object({
        Action: z.literal('DeleteDBClusterAutomatedBackup'),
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
