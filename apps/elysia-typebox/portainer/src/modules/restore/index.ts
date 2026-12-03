import { Elysia, t } from 'elysia'
import { BackupRestorePayloadSchema } from '../../components/schemas'
import { RestoreModel } from './model'

export const restore = new Elysia()
  .model({ BackupRestorePayload: BackupRestorePayloadSchema })
  .post('/restore', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RestoreModel.RestoreHeaders,
    body: 'BackupRestorePayload',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['backup'],
      summary: 'Triggers a system restore using provided backup file',
      description:
        'Triggers a system restore using provided backup file\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)',
      operationId: 'Restore',
    },
  })
