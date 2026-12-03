import { Elysia, t } from 'elysia'
import { BackupsModel } from './model'

export const backups = new Elysia()
  .get('/backups', () => { throw new Error('Not implemented') }, {
    response: {
      200: BackupsModel.listBackupsResponse200,
      401: BackupsModel.listBackupsResponse401,
      403: BackupsModel.listBackupsResponse403,
    },
    detail: { tags: ['Backups'], summary: 'List Backups', operationId: 'listBackups' },
  })
  .post('/backups', () => { throw new Error('Not implemented') }, {
    response: {
      202: BackupsModel.createBackupResponse202,
      401: BackupsModel.createBackupResponse401,
      403: BackupsModel.createBackupResponse403,
    },
    detail: {
      tags: ['Backups'],
      summary: 'Create Backup',
      description:
        'Async. Enqueues a `backup.create` job and returns 202 with the job ID.\nPoll `GET /api/v1/jobs/{jobId}` for completion. The backup includes a\nsanitized database copy with all secrets stripped.\n',
      operationId: 'createBackup',
    },
  })
  .get('/backups/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: BackupsModel.downloadBackupParams,
    response: {
      200: t.Void(),
      400: BackupsModel.downloadBackupResponse400,
      401: BackupsModel.downloadBackupResponse401,
      403: BackupsModel.downloadBackupResponse403,
      404: BackupsModel.downloadBackupResponse404,
    },
    detail: {
      tags: ['Backups'],
      summary: 'Download Backup',
      description:
        'Download a backup archive. The local file on disk is full-fidelity, but\nthe downloaded copy is sanitized on the fly so it is safer to share.\nThe following are removed from the downloaded archive:\n\n- Arr instances (URLs, API keys, sync configs, drift state, rename and\n  cleanup history)\n- Notification services (webhook URLs, tokens, history)\n- User accounts and active sessions\n- Personal access tokens for linked databases\n- AI and TMDB API keys\n\nThe local archive on the server is not modified. Restoring the\ndownloaded file on a different host will require re-adding the removed\nitems.\n',
      operationId: 'downloadBackup',
    },
  })
  .delete('/backups/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: BackupsModel.deleteBackupParams,
    response: {
      200: BackupsModel.deleteBackupResponse200,
      400: BackupsModel.deleteBackupResponse400,
      401: BackupsModel.deleteBackupResponse401,
      403: BackupsModel.deleteBackupResponse403,
      404: BackupsModel.deleteBackupResponse404,
    },
    detail: { tags: ['Backups'], summary: 'Delete Backup', operationId: 'deleteBackup' },
  })
  .post('/backups/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: BackupsModel.uploadBackupBody,
    response: {
      201: BackupsModel.uploadBackupResponse201,
      400: BackupsModel.uploadBackupResponse400,
      401: BackupsModel.uploadBackupResponse401,
      403: BackupsModel.uploadBackupResponse403,
    },
    detail: {
      tags: ['Backups'],
      summary: 'Upload Backup',
      description:
        'Only `.tar.gz` files, max 1GB. Archive contents are scanned for path\ntraversal entries (zip slip protection). Files without a `backup-` prefix\nare renamed to `backup-uploaded-{timestamp}.tar.gz`. Duplicates rejected.\n',
      operationId: 'uploadBackup',
    },
  })
  .get('/backups/settings', () => { throw new Error('Not implemented') }, {
    response: {
      200: BackupsModel.getBackupSettingsResponse200,
      401: BackupsModel.getBackupSettingsResponse401,
      403: BackupsModel.getBackupSettingsResponse403,
    },
    detail: { tags: ['Backups'], summary: 'Get Backup Settings', operationId: 'getBackupSettings' },
  })
  .patch('/backups/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: BackupsModel.updateBackupSettingsBody,
    response: {
      200: BackupsModel.updateBackupSettingsResponse200,
      400: BackupsModel.updateBackupSettingsResponse400,
      401: BackupsModel.updateBackupSettingsResponse401,
      403: BackupsModel.updateBackupSettingsResponse403,
    },
    detail: {
      tags: ['Backups'],
      summary: 'Update Backup Settings',
      description:
        'Partial update. After saving, backup jobs are rescheduled to match the\nnew settings.\n',
      operationId: 'updateBackupSettings',
    },
  })
