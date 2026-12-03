import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BackupBackupPayloadSchema } from '../components'

export const backupHandler = new Hono().post(
  '/backup',
  describeRoute({
    description:
      'Creates an archive with a system data snapshot that could be used to restore the system.\n**Access policy**: admin',
    operationId: 'Backup',
    responses: {
      '200': { description: 'Success' },
      '400': { description: 'Invalid request' },
      '500': { description: 'Server error' },
    },
    security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    summary:
      'Creates an archive with a system data snapshot that could be used to restore the system.',
    tags: ['backup'],
  }),
  validator('json', Schema.toStandardSchemaV1(BackupBackupPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
