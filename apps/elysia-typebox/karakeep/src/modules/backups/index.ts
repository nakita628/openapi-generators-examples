import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { BackupsModel } from './model'

export const backups = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/backups', () => { throw new Error('Not implemented') }, {
    response: { 200: BackupsModel.listBackupsResponse200, 401: t.Void() },
    detail: {
      tags: ['Backups'],
      summary: 'Get all backups',
      description:
        'Retrieve a list of all backups for the authenticated user, including their status and metadata.',
      operationId: 'listBackups',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/backups', () => { throw new Error('Not implemented') }, {
    response: { 201: BackupsModel.createBackupResponse201, 401: t.Void() },
    detail: {
      tags: ['Backups'],
      summary: 'Trigger a new backup',
      description:
        'Trigger a new full account backup. The backup is created asynchronously — use GET /backups/{backupId} to check its status.',
      operationId: 'createBackup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/backups/:backupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BackupsModel.getBackupParams,
    response: { 200: BackupsModel.getBackupResponse200, 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Backups'],
      summary: 'Get a single backup',
      description:
        'Retrieve metadata for a single backup, including its current status (pending, success, or failure).',
      operationId: 'getBackup',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/backups/:backupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BackupsModel.deleteBackupParams,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Backups'],
      summary: 'Delete a backup',
      description: 'Permanently delete a backup and its associated archive file.',
      operationId: 'deleteBackup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/backups/:backupId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: BackupsModel.downloadBackupParams,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Backups'],
      summary: 'Download a backup',
      description:
        "Download a completed backup as a zip archive. The backup must have a 'success' status.",
      operationId: 'downloadBackup',
      security: [{ bearerAuth: [] }],
    },
  })
