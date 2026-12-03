import { t, type UnwrapSchema } from 'elysia'

export const BackupsModel = {
  listBackupsResponse200: t.Array(
    t.Object({
      filename: t.String({
        example: 'backup-2026-03-15-100005.tar.gz',
        description: 'Backup archive filename',
      }),
      created: t.Date({ description: 'File modification time (when the backup was created)' }),
      size: t.Integer({ maximum: 9007199254740991, description: 'File size in bytes' }),
      sizeFormatted: t.String({ example: '12.34 MB', description: 'Human-readable file size' }),
    }),
  ),
  listBackupsResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  listBackupsResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  createBackupResponse202: t.Object({
    jobId: t.Integer({
      maximum: 9007199254740991,
      description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
    }),
  }),
  createBackupResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  createBackupResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  downloadBackupParams: t.Object({ filename: t.String() }),
  downloadBackupResponse400: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  downloadBackupResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  downloadBackupResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  downloadBackupResponse404: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  deleteBackupParams: t.Object({ filename: t.String() }),
  deleteBackupResponse200: t.Object({ success: t.Boolean({ example: true }) }),
  deleteBackupResponse400: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  deleteBackupResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  deleteBackupResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  deleteBackupResponse404: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  uploadBackupBody: t.Form({
    file: t.File({ description: 'The `.tar.gz` backup archive to upload' }),
  }),
  uploadBackupResponse201: t.Object({
    filename: t.String({ description: 'Stored filename (may differ from upload name)' }),
    size: t.Integer({ maximum: 9007199254740991, description: 'File size in bytes' }),
    sizeFormatted: t.String({ description: 'Human-readable file size' }),
  }),
  uploadBackupResponse400: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  uploadBackupResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  uploadBackupResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getBackupSettingsResponse200: t.Object({
    schedule: t.UnionEnum(['hourly', 'daily', 'weekly', 'monthly'], {
      description: 'How often automatic backups run',
      default: undefined,
    }),
    retentionDays: t.Integer({
      minimum: 1,
      maximum: 365,
      description: 'Days to keep backups before cleanup deletes them',
    }),
    enabled: t.Boolean({ description: 'Whether automatic backups are enabled' }),
    includeDatabase: t.Boolean({ description: 'Whether to include the database in backups' }),
    compressionEnabled: t.Boolean({ description: 'Whether backup compression is enabled' }),
  }),
  getBackupSettingsResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getBackupSettingsResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  updateBackupSettingsBody: t.Object(
    {
      schedule: t.Optional(
        t.UnionEnum(['hourly', 'daily', 'weekly', 'monthly'], { default: undefined }),
      ),
      retentionDays: t.Optional(t.Integer({ minimum: 1, maximum: 365 })),
      enabled: t.Optional(t.Boolean()),
    },
    { description: 'All fields are optional. Only provided fields are updated.' },
  ),
  updateBackupSettingsResponse200: t.Object({
    schedule: t.UnionEnum(['hourly', 'daily', 'weekly', 'monthly'], {
      description: 'How often automatic backups run',
      default: undefined,
    }),
    retentionDays: t.Integer({
      minimum: 1,
      maximum: 365,
      description: 'Days to keep backups before cleanup deletes them',
    }),
    enabled: t.Boolean({ description: 'Whether automatic backups are enabled' }),
    includeDatabase: t.Boolean({ description: 'Whether to include the database in backups' }),
    compressionEnabled: t.Boolean({ description: 'Whether backup compression is enabled' }),
  }),
  updateBackupSettingsResponse400: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  updateBackupSettingsResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  updateBackupSettingsResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
} as const

export type BackupsModel = {
  [k in keyof typeof BackupsModel]: UnwrapSchema<(typeof BackupsModel)[k]>
}
