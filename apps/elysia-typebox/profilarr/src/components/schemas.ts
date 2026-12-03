import { t } from 'elysia'

export const HealthStatusSchema = t.UnionEnum(['healthy', 'degraded', 'unhealthy'], {
  description: 'Overall health status',
  default: undefined,
})

export const ErrorResponseSchema = t.Object({
  error: t.String({ example: 'Unauthorized', description: 'Error message' }),
})

export const HealthCheckResponseSchema = t.Object({
  status: t.UnionEnum(['healthy', 'degraded', 'unhealthy'], {
    description: 'Overall health status',
    default: undefined,
  }),
  timestamp: t.Date({ description: 'Current server time' }),
})

export const StatusResponseSchema = t.Object({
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
})

export const StatusDatabaseSchema = t.Object({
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
})

export const StatusDatabaseCountsSchema = t.Object({
  customFormats: t.Integer({ maximum: 9007199254740991, description: 'Number of custom formats' }),
  qualityProfiles: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of quality profiles',
  }),
  regularExpressions: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of regular expressions',
  }),
  delayProfiles: t.Integer({ maximum: 9007199254740991, description: 'Number of delay profiles' }),
})

export const StatusArrSchema = t.Object({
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
      lastSyncedAt: t.Union([t.Date({ description: 'Last successful sync timestamp' }), t.Null()]),
    }),
    delayProfiles: t.Object({
      configured: t.Boolean({ description: 'Whether this sync section has been configured' }),
      status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
      lastSyncedAt: t.Union([t.Date({ description: 'Last successful sync timestamp' }), t.Null()]),
    }),
    mediaManagement: t.Object({
      configured: t.Boolean({ description: 'Whether this sync section has been configured' }),
      status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
      lastSyncedAt: t.Union([t.Date({ description: 'Last successful sync timestamp' }), t.Null()]),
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
})

export const StatusArrSyncSchema = t.Object({
  qualityProfiles: t.Object({
    count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of synced quality profiles',
    }),
    status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
    lastSyncedAt: t.Union([t.Date({ description: 'Last successful sync timestamp' }), t.Null()]),
  }),
  delayProfiles: t.Object({
    configured: t.Boolean({ description: 'Whether this sync section has been configured' }),
    status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
    lastSyncedAt: t.Union([t.Date({ description: 'Last successful sync timestamp' }), t.Null()]),
  }),
  mediaManagement: t.Object({
    configured: t.Boolean({ description: 'Whether this sync section has been configured' }),
    status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
    lastSyncedAt: t.Union([t.Date({ description: 'Last successful sync timestamp' }), t.Null()]),
  }),
})

export const StatusArrSyncQualityProfilesSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, description: 'Number of synced quality profiles' }),
  status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
  lastSyncedAt: t.Union([t.Date({ description: 'Last successful sync timestamp' }), t.Null()]),
})

export const StatusArrSyncSectionSchema = t.Object({
  configured: t.Boolean({ description: 'Whether this sync section has been configured' }),
  status: t.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
  lastSyncedAt: t.Union([t.Date({ description: 'Last successful sync timestamp' }), t.Null()]),
})

export const StatusArrDriftSchema = t.Object({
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
})

export const StatusJobsSchema = t.Object({
  active: t.Integer({ maximum: 9007199254740991, description: 'Number of currently running jobs' }),
  queued: t.Integer({ maximum: 9007199254740991, description: 'Number of queued jobs' }),
  nextRunAt: t.Union([t.Date({ description: 'Earliest scheduled job run time' }), t.Null()]),
})

export const StatusBackupsSchema = t.Object({
  enabled: t.Boolean({ description: 'Whether automatic backups are enabled' }),
  lastBackupAt: t.Union([t.Date({ description: 'Timestamp of last backup' }), t.Null()]),
})

export const StatusAnnouncementsSchema = t.Object({
  unread: t.Integer({
    maximum: 9007199254740991,
    description:
      "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
  }),
})

export const AnnouncementSeveritySchema = t.UnionEnum(['info', 'warning', 'critical'], {
  description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
  default: undefined,
})

export const AnnouncementSummarySchema = t.Object(
  {
    id: t.String({ description: 'ULID, immutable once published.' }),
    title: t.String(),
    severity: t.UnionEnum(['info', 'warning', 'critical'], {
      description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
      default: undefined,
    }),
    publishedAt: t.Date({ description: 'ISO-8601 UTC. Drives sort order.' }),
    expiresAt: t.Union([t.Date({ description: 'Null = no expiry.' }), t.Null()]),
    minVersion: t.Union([
      t.String({ description: 'Minimum running version for this announcement to apply.' }),
      t.Null(),
    ]),
    maxVersion: t.Union([
      t.String({ description: 'Maximum running version for this announcement to apply.' }),
      t.Null(),
    ]),
    link: t.Union([
      t.String({ format: 'uri', description: 'Optional external "Read more" URL.' }),
      t.Null(),
    ]),
    readAt: t.Union([
      t.Date({ description: 'When the announcement was opened in the app. Null = unread.' }),
      t.Null(),
    ]),
  },
  { description: 'Announcement without body. Returned by the list endpoint.' },
)

export const AnnouncementDetailSchema = t.Object(
  {
    id: t.String(),
    title: t.String(),
    severity: t.UnionEnum(['info', 'warning', 'critical'], {
      description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
      default: undefined,
    }),
    publishedAt: t.Date(),
    expiresAt: t.Union([t.Date(), t.Null()]),
    minVersion: t.Union([t.String(), t.Null()]),
    maxVersion: t.Union([t.String(), t.Null()]),
    link: t.Union([t.String({ format: 'uri' }), t.Null()]),
    readAt: t.Union([t.Date(), t.Null()]),
    body: t.Union([
      t.String({
        description:
          'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
      }),
      t.Null(),
    ]),
  },
  { description: 'Announcement with the full markdown body. Returned by the detail endpoint.' },
)

export const ArrTypeSchema = t.UnionEnum(['radarr', 'sonarr'], {
  description: 'Type of Arr instance',
  default: undefined,
})

export const CustomFormatRefSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991, description: 'Custom format ID' }),
  name: t.String({ description: 'Custom format name' }),
})

export const ScoreBreakdownItemSchema = t.Object({
  name: t.String({ description: 'Custom format name' }),
  score: t.Integer({
    maximum: 9007199254740991,
    description: 'Score assigned by the quality profile',
  }),
})

export const ArrInstanceSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991, description: 'Instance ID' }),
  name: t.String({ description: 'Display name' }),
  type: t.UnionEnum(['radarr', 'sonarr'], {
    description: 'Type of Arr instance',
    default: undefined,
  }),
  url: t.String({ description: "Instance URL used by Profilarr's backend for API calls" }),
  external_url: t.Optional(
    t.Union([
      t.String({
        example: 'https://radarr.example.com',
        description:
          'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
      }),
      t.Null(),
    ]),
  ),
  tags: t.Optional(t.Union([t.String({ description: 'JSON array of tags' }), t.Null()])),
  enabled: t.Integer({
    maximum: 9007199254740991,
    description: 'Whether the instance is active (0 or 1)',
  }),
  library_refresh_interval: t.Integer({
    maximum: 9007199254740991,
    description: 'Library cache refresh interval in minutes (0 = manual)',
  }),
  library_last_refreshed_at: t.Optional(
    t.Union([t.String({ description: 'Last library refresh timestamp' }), t.Null()]),
  ),
  detected_version: t.Optional(
    t.Union([
      t.String({
        example: '5.0.0.2569',
        description:
          'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
      }),
      t.Null(),
    ]),
  ),
  detected_api: t.Optional(
    t.Union([
      t.String({
        example: 'v5',
        description:
          "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
      }),
      t.Null(),
    ]),
  ),
  detected_at: t.Optional(
    t.Union([t.String({ description: 'When the last successful version probe ran' }), t.Null()]),
  ),
  created_at: t.String({ description: 'Creation timestamp' }),
  updated_at: t.String({ description: 'Last update timestamp' }),
})

export const DatabaseInstanceSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991, description: 'Database instance ID' }),
  uuid: t.String({ format: 'uuid', description: 'Unique identifier' }),
  name: t.String({ description: 'Display name' }),
  repository_url: t.String({ description: 'GitHub repository URL' }),
  sync_strategy: t.Integer({
    maximum: 9007199254740991,
    description: 'Auto-sync interval in minutes (0 = manual only)',
  }),
  auto_pull: t.Integer({
    maximum: 9007199254740991,
    description: 'Whether to automatically pull updates (0 or 1)',
  }),
  enabled: t.Integer({
    maximum: 9007199254740991,
    description: 'Whether the database is active (0 or 1)',
  }),
  is_private: t.Integer({
    maximum: 9007199254740991,
    description: 'Whether the repository is private (0 or 1)',
  }),
  local_ops_enabled: t.Integer({
    maximum: 9007199254740991,
    description: 'Whether local ops editing is enabled (0 or 1)',
  }),
  git_user_name: t.Optional(
    t.Union([t.String({ description: 'Git user name for commits' }), t.Null()]),
  ),
  git_user_email: t.Optional(
    t.Union([t.String({ description: 'Git user email for commits' }), t.Null()]),
  ),
  conflict_strategy: t.UnionEnum(['override', 'align', 'ask'], {
    description: 'How to handle conflicts between local tweaks and upstream updates',
    default: undefined,
  }),
  last_synced_at: t.Optional(
    t.Union([t.String({ description: 'Last successful sync timestamp' }), t.Null()]),
  ),
  created_at: t.String({ description: 'Creation timestamp' }),
  updated_at: t.String({ description: 'Last update timestamp' }),
  hasPat: t.Boolean({ description: 'Whether a personal access token is configured' }),
})

export const CreateDatabaseInputSchema = t.Object({
  name: t.String({ description: 'Display name (must be unique)' }),
  repository_url: t.String({ description: 'GitHub repository URL' }),
  branch: t.Optional(
    t.String({ description: "Git branch to clone (defaults to remote's default branch)" }),
  ),
  personal_access_token: t.Optional(
    t.String({ description: 'GitHub PAT for private repos and push access' }),
  ),
  git_user_name: t.Optional(
    t.String({ description: 'Required when personal_access_token is set' }),
  ),
  git_user_email: t.Optional(
    t.String({ description: 'Required when personal_access_token is set' }),
  ),
  sync_strategy: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Auto-sync interval in minutes (0 = manual only)',
      default: 0,
    }),
  ),
  auto_pull: t.Optional(
    t.Boolean({ description: 'Whether to automatically pull updates', default: false }),
  ),
  local_ops_enabled: t.Optional(
    t.Boolean({
      description:
        'Force writes to local user ops even with a PAT (requires personal_access_token)',
      default: false,
    }),
  ),
  conflict_strategy: t.Optional(
    t.UnionEnum(['override', 'align', 'ask'], {
      description:
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      default: 'override',
    }),
  ),
})

export const UpdateDatabaseInputSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Display name (must be unique)' })),
    personal_access_token: t.Optional(
      t.String({ description: 'GitHub PAT for private repos and push access' }),
    ),
    git_user_name: t.Optional(
      t.String({ description: 'Required when personal_access_token is set' }),
    ),
    git_user_email: t.Optional(
      t.String({ description: 'Required when personal_access_token is set' }),
    ),
    sync_strategy: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Auto-sync interval in minutes (0 = manual only)',
      }),
    ),
    auto_pull: t.Optional(t.Boolean({ description: 'Whether to automatically pull updates' })),
    local_ops_enabled: t.Optional(
      t.Boolean({
        description:
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
      }),
    ),
    conflict_strategy: t.Optional(
      t.UnionEnum(['override', 'align', 'ask'], {
        description:
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        default: undefined,
      }),
    ),
  },
  { description: 'All fields are optional. Unknown fields are silently ignored.' },
)

export const SyncTriggerResponseSchema = t.Object({
  jobId: t.Integer({
    maximum: 9007199254740991,
    description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}',
  }),
})

export const JobStatusSchema = t.UnionEnum(
  ['queued', 'running', 'success', 'failed', 'cancelled'],
  { description: 'Current state of the job in the queue', default: undefined },
)

export const JobSourceSchema = t.UnionEnum(['manual', 'schedule', 'system'], {
  description: 'How the job was triggered',
  default: undefined,
})

export const JobRunResultSchema = t.Object({
  status: t.UnionEnum(['success', 'failure', 'skipped', 'cancelled'], {
    description: 'Outcome of the job execution',
    default: undefined,
  }),
  output: t.Union([t.String({ description: 'Human-readable output from the handler' }), t.Null()]),
  error: t.Union([t.String({ description: 'Error message if the job failed' }), t.Null()]),
  durationMs: t.Integer({
    maximum: 9007199254740991,
    description: 'Execution time in milliseconds',
  }),
})

export const JobResponseSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991, description: 'Job queue ID' }),
  jobType: t.String({ description: 'Job type identifier (e.g. backup.create, arr.sync)' }),
  status: t.UnionEnum(['queued', 'running', 'success', 'failed', 'cancelled'], {
    description: 'Current state of the job in the queue',
    default: undefined,
  }),
  source: t.UnionEnum(['manual', 'schedule', 'system'], {
    description: 'How the job was triggered',
    default: undefined,
  }),
  createdAt: t.String({ description: 'When the job was enqueued' }),
  startedAt: t.Union([
    t.String({ description: 'When execution started (null if still queued)' }),
    t.Null(),
  ]),
  finishedAt: t.Union([
    t.String({ description: 'When execution finished (null if not yet complete)' }),
    t.Null(),
  ]),
  result: t.Union(
    [
      t.Object({
        status: t.UnionEnum(['success', 'failure', 'skipped', 'cancelled'], {
          description: 'Outcome of the job execution',
          default: undefined,
        }),
        output: t.Union([
          t.String({ description: 'Human-readable output from the handler' }),
          t.Null(),
        ]),
        error: t.Union([t.String({ description: 'Error message if the job failed' }), t.Null()]),
        durationMs: t.Integer({
          maximum: 9007199254740991,
          description: 'Execution time in milliseconds',
        }),
      }),
      t.Null(),
    ],
    { description: 'Latest run result, or null if the job has not executed yet' },
  ),
})

export const BackupFileSchema = t.Object({
  filename: t.String({
    example: 'backup-2026-03-15-100005.tar.gz',
    description: 'Backup archive filename',
  }),
  created: t.Date({ description: 'File modification time (when the backup was created)' }),
  size: t.Integer({ maximum: 9007199254740991, description: 'File size in bytes' }),
  sizeFormatted: t.String({ example: '12.34 MB', description: 'Human-readable file size' }),
})

export const BackupCreateResponseSchema = t.Object({
  jobId: t.Integer({
    maximum: 9007199254740991,
    description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
  }),
})

export const BackupUploadResponseSchema = t.Object({
  filename: t.String({ description: 'Stored filename (may differ from upload name)' }),
  size: t.Integer({ maximum: 9007199254740991, description: 'File size in bytes' }),
  sizeFormatted: t.String({ description: 'Human-readable file size' }),
})

export const BackupSettingsSchema = t.Object({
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
})

export const BackupSettingsUpdateSchema = t.Object(
  {
    schedule: t.Optional(
      t.UnionEnum(['hourly', 'daily', 'weekly', 'monthly'], { default: undefined }),
    ),
    retentionDays: t.Optional(t.Integer({ minimum: 1, maximum: 365 })),
    enabled: t.Optional(t.Boolean()),
  },
  { description: 'All fields are optional. Only provided fields are updated.' },
)
