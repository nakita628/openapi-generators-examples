import { Elysia, t } from 'elysia'
import {
  BackupManifestDtoSchema,
  BackupOptionsDtoSchema,
  BackupRestoreRequestDtoSchema,
  ProblemDetailsSchema,
} from '../../components/schemas'
import { BackupModel } from './model'

export const backup = new Elysia()
  .model({
    BackupManifestDto: BackupManifestDtoSchema,
    BackupOptionsDto: BackupOptionsDtoSchema,
    BackupRestoreRequestDto: BackupRestoreRequestDtoSchema,
    ProblemDetails: ProblemDetailsSchema,
  })
  .get('/Backup', () => { throw new Error('Not implemented') }, {
    response: {
      200: BackupModel.ListBackupsResponse200,
      401: t.Void(),
      403: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Backup'],
      summary: 'Gets a list of all currently present backups in the backup directory.',
      operationId: 'ListBackups',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Backup/Create', ({ body }) => { throw new Error('Not implemented') }, {
    body: BackupModel.CreateBackupBody,
    response: { 200: 'BackupManifestDto', 401: t.Void(), 403: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Backup'],
      summary: 'Creates a new Backup.',
      operationId: 'CreateBackup',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Backup/Manifest', ({ query }) => { throw new Error('Not implemented') }, {
    query: BackupModel.GetBackupQuery,
    response: {
      200: 'BackupManifestDto',
      204: t.Void(),
      401: t.Void(),
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Backup'],
      summary: 'Gets the descriptor from an existing archive is present.',
      operationId: 'GetBackup',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Backup/Restore', ({ body }) => { throw new Error('Not implemented') }, {
    body: BackupModel.StartRestoreBackupBody,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Backup'],
      summary: 'Restores to a backup by restarting the server and applying the backup.',
      operationId: 'StartRestoreBackup',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
