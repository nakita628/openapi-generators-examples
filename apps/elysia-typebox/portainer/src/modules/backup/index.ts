import { Elysia, t } from 'elysia'
import { BackupBackupPayloadSchema } from '../../components/schemas'
import { BackupModel } from './model'

export const backup = new Elysia()
  .model({ BackupBackupPayload: BackupBackupPayloadSchema })
  .post('/backup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BackupBackupPayload',
    response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['backup'],
      summary:
        'Creates an archive with a system data snapshot that could be used to restore the system.',
      description:
        'Creates an archive with a system data snapshot that could be used to restore the system.\n**Access policy**: admin',
      operationId: 'Backup',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
