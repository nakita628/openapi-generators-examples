import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  getStatusResponse200: t.Object({
    version: t.String({ description: 'Application version' }),
    uptime: t.Integer({ maximum: 9007199254740991, description: 'Server uptime in seconds' }),
    timezone: t.String({ description: 'Server timezone (IANA, e.g. "America/New_York")' }),
    databases: t.Array(
      t.Object({
        id: t.Integer({ maximum: 9007199254740991, description: 'Database instance ID' }),
        name: t.String({ description: 'Display name' }),
        enabled: t.Boolean({ description: 'Whether the database is active' }),
        lastSyncedAt: t.Union([
          t.Date({ description: 'Last successful sync check timestamp' }),
          t.Null(),
        ]),
        syncStrategy: t.UnionEnum(['manual', 'auto'], {
          description: 'Sync strategy',
          default: undefined,
        }),
        counts: t.Object({
          customFormats: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of custom formats',
          }),
          qualityProfiles: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of quality profiles',
          }),
          regularExpressions: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of regular expressions',
          }),
          delayProfiles: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of delay profiles',
          }),
        }),
      }),
    ),
    arrs: t.Array(
      t.Object({
        id: t.Integer({ maximum: 9007199254740991, description: 'Arr instance ID' }),
        name: t.String({ description: 'Display name' }),
        type: t.UnionEnum(['radarr', 'sonarr'], {
          description: 'Arr application type',
          default: undefined,
        }),
        enabled: t.Boolean({ description: 'Whether the instance is active' }),
        sync: t.Object({
          qualityProfiles: t.Object({
            count: t.Integer({
              maximum: 9007199254740991,
              description: 'Number of synced quality profiles',
            }),
            status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
            lastSyncedAt: t.Union([
              t.Date({ description: 'Last successful sync timestamp' }),
              t.Null(),
            ]),
          }),
          delayProfiles: t.Object({
            configured: t.Boolean({ description: 'Whether this sync section has been configured' }),
            status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
            lastSyncedAt: t.Union([
              t.Date({ description: 'Last successful sync timestamp' }),
              t.Null(),
            ]),
          }),
          mediaManagement: t.Object({
            configured: t.Boolean({ description: 'Whether this sync section has been configured' }),
            status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
            lastSyncedAt: t.Union([
              t.Date({ description: 'Last successful sync timestamp' }),
              t.Null(),
            ]),
          }),
        }),
        drift: t.Union(
          [
            t.Object({
              lastCheckedAt: t.Date({ description: 'When drift was last checked' }),
              drifted: t.Boolean({ description: 'Whether any section has drifted' }),
              details: t.Object({
                qualityProfiles: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of drifted quality profiles',
                }),
                delayProfiles: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of drifted delay profiles',
                }),
                mediaManagement: t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of drifted media management configs',
                }),
              }),
            }),
            t.Null(),
          ],
          { description: 'Drift detection result (null until implemented)' },
        ),
      }),
    ),
    jobs: t.Object({
      active: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of currently running jobs',
      }),
      queued: t.Integer({ maximum: 9007199254740991, description: 'Number of queued jobs' }),
      nextRunAt: t.Union([t.Date({ description: 'Earliest scheduled job run time' }), t.Null()]),
    }),
    backups: t.Object({
      enabled: t.Boolean({ description: 'Whether automatic backups are enabled' }),
      lastBackupAt: t.Union([t.Date({ description: 'Timestamp of last backup' }), t.Null()]),
    }),
    announcements: t.Object({
      unread: t.Integer({
        maximum: 9007199254740991,
        description:
          "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
      }),
    }),
  }),
  getStatusResponse401: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
  getStatusResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
