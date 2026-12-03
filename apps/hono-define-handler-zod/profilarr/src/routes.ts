import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const HealthStatusSchema = z
  .enum(['healthy', 'degraded', 'unhealthy'])
  .meta({ description: 'Overall health status' })

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const ErrorResponseSchema = z.object({
  error: z.string().meta({ description: 'Error message', examples: ['Unauthorized'] }),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const HealthCheckResponseSchema = z.object({
  status: z
    .enum(['healthy', 'degraded', 'unhealthy'])
    .meta({ description: 'Overall health status' }),
  timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Current server time' }),
})

export type HealthCheckResponse = z.infer<typeof HealthCheckResponseSchema>

export const StatusResponseSchema = z.object({
  version: z.string().meta({ description: 'Application version' }),
  uptime: z.int().meta({ description: 'Server uptime in seconds' }),
  timezone: z.string().meta({ description: 'Server timezone (IANA, e.g. "America/New_York")' }),
  databases: z.array(
    z.object({
      id: z.int().meta({ description: 'Database instance ID' }),
      name: z.string().meta({ description: 'Display name' }),
      enabled: z.boolean().meta({ description: 'Whether the database is active' }),
      lastSyncedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Last successful sync check timestamp' }),
      syncStrategy: z.enum(['manual', 'auto']).meta({ description: 'Sync strategy' }),
      counts: z.object({
        customFormats: z.int().meta({ description: 'Number of custom formats' }),
        qualityProfiles: z.int().meta({ description: 'Number of quality profiles' }),
        regularExpressions: z.int().meta({ description: 'Number of regular expressions' }),
        delayProfiles: z.int().meta({ description: 'Number of delay profiles' }),
      }),
    }),
  ),
  arrs: z.array(
    z.object({
      id: z.int().meta({ description: 'Arr instance ID' }),
      name: z.string().meta({ description: 'Display name' }),
      type: z.enum(['radarr', 'sonarr']).meta({ description: 'Arr application type' }),
      enabled: z.boolean().meta({ description: 'Whether the instance is active' }),
      sync: z.object({
        qualityProfiles: z.object({
          count: z.int().meta({ description: 'Number of synced quality profiles' }),
          status: z
            .string()
            .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
          lastSyncedAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Last successful sync timestamp' }),
        }),
        delayProfiles: z.object({
          configured: z
            .boolean()
            .meta({ description: 'Whether this sync section has been configured' }),
          status: z
            .string()
            .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
          lastSyncedAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Last successful sync timestamp' }),
        }),
        mediaManagement: z.object({
          configured: z
            .boolean()
            .meta({ description: 'Whether this sync section has been configured' }),
          status: z
            .string()
            .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
          lastSyncedAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Last successful sync timestamp' }),
        }),
      }),
      drift: z
        .xor([
          z.object({
            lastCheckedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When drift was last checked' }),
            drifted: z.boolean().meta({ description: 'Whether any section has drifted' }),
            details: z.object({
              qualityProfiles: z.int().meta({ description: 'Number of drifted quality profiles' }),
              delayProfiles: z.int().meta({ description: 'Number of drifted delay profiles' }),
              mediaManagement: z
                .int()
                .meta({ description: 'Number of drifted media management configs' }),
            }),
          }),
          z.null(),
        ])
        .meta({ description: 'Drift detection result (null until implemented)' }),
    }),
  ),
  jobs: z.object({
    active: z.int().meta({ description: 'Number of currently running jobs' }),
    queued: z.int().meta({ description: 'Number of queued jobs' }),
    nextRunAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Earliest scheduled job run time' }),
  }),
  backups: z.object({
    enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
    lastBackupAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp of last backup' }),
  }),
  announcements: z.object({
    unread: z
      .int()
      .meta({
        description:
          "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
      }),
  }),
})

export type StatusResponse = z.infer<typeof StatusResponseSchema>

export const StatusDatabaseSchema = z.object({
  id: z.int().meta({ description: 'Database instance ID' }),
  name: z.string().meta({ description: 'Display name' }),
  enabled: z.boolean().meta({ description: 'Whether the database is active' }),
  lastSyncedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Last successful sync check timestamp' }),
  syncStrategy: z.enum(['manual', 'auto']).meta({ description: 'Sync strategy' }),
  counts: z.object({
    customFormats: z.int().meta({ description: 'Number of custom formats' }),
    qualityProfiles: z.int().meta({ description: 'Number of quality profiles' }),
    regularExpressions: z.int().meta({ description: 'Number of regular expressions' }),
    delayProfiles: z.int().meta({ description: 'Number of delay profiles' }),
  }),
})

export type StatusDatabase = z.infer<typeof StatusDatabaseSchema>

export const StatusDatabaseCountsSchema = z.object({
  customFormats: z.int().meta({ description: 'Number of custom formats' }),
  qualityProfiles: z.int().meta({ description: 'Number of quality profiles' }),
  regularExpressions: z.int().meta({ description: 'Number of regular expressions' }),
  delayProfiles: z.int().meta({ description: 'Number of delay profiles' }),
})

export type StatusDatabaseCounts = z.infer<typeof StatusDatabaseCountsSchema>

export const StatusArrSchema = z.object({
  id: z.int().meta({ description: 'Arr instance ID' }),
  name: z.string().meta({ description: 'Display name' }),
  type: z.enum(['radarr', 'sonarr']).meta({ description: 'Arr application type' }),
  enabled: z.boolean().meta({ description: 'Whether the instance is active' }),
  sync: z.object({
    qualityProfiles: z.object({
      count: z.int().meta({ description: 'Number of synced quality profiles' }),
      status: z.string().meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
      lastSyncedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Last successful sync timestamp' }),
    }),
    delayProfiles: z.object({
      configured: z
        .boolean()
        .meta({ description: 'Whether this sync section has been configured' }),
      status: z.string().meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
      lastSyncedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Last successful sync timestamp' }),
    }),
    mediaManagement: z.object({
      configured: z
        .boolean()
        .meta({ description: 'Whether this sync section has been configured' }),
      status: z.string().meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
      lastSyncedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Last successful sync timestamp' }),
    }),
  }),
  drift: z
    .xor([
      z.object({
        lastCheckedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When drift was last checked' }),
        drifted: z.boolean().meta({ description: 'Whether any section has drifted' }),
        details: z.object({
          qualityProfiles: z.int().meta({ description: 'Number of drifted quality profiles' }),
          delayProfiles: z.int().meta({ description: 'Number of drifted delay profiles' }),
          mediaManagement: z
            .int()
            .meta({ description: 'Number of drifted media management configs' }),
        }),
      }),
      z.null(),
    ])
    .meta({ description: 'Drift detection result (null until implemented)' }),
})

export type StatusArr = z.infer<typeof StatusArrSchema>

export const StatusArrSyncSchema = z.object({
  qualityProfiles: z.object({
    count: z.int().meta({ description: 'Number of synced quality profiles' }),
    status: z.string().meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
    lastSyncedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last successful sync timestamp' }),
  }),
  delayProfiles: z.object({
    configured: z.boolean().meta({ description: 'Whether this sync section has been configured' }),
    status: z.string().meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
    lastSyncedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last successful sync timestamp' }),
  }),
  mediaManagement: z.object({
    configured: z.boolean().meta({ description: 'Whether this sync section has been configured' }),
    status: z.string().meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
    lastSyncedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Last successful sync timestamp' }),
  }),
})

export type StatusArrSync = z.infer<typeof StatusArrSyncSchema>

export const StatusArrSyncQualityProfilesSchema = z.object({
  count: z.int().meta({ description: 'Number of synced quality profiles' }),
  status: z.string().meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
  lastSyncedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Last successful sync timestamp' }),
})

export type StatusArrSyncQualityProfiles = z.infer<typeof StatusArrSyncQualityProfilesSchema>

export const StatusArrSyncSectionSchema = z.object({
  configured: z.boolean().meta({ description: 'Whether this sync section has been configured' }),
  status: z.string().meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
  lastSyncedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Last successful sync timestamp' }),
})

export type StatusArrSyncSection = z.infer<typeof StatusArrSyncSectionSchema>

export const StatusArrDriftSchema = z.object({
  lastCheckedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When drift was last checked' }),
  drifted: z.boolean().meta({ description: 'Whether any section has drifted' }),
  details: z.object({
    qualityProfiles: z.int().meta({ description: 'Number of drifted quality profiles' }),
    delayProfiles: z.int().meta({ description: 'Number of drifted delay profiles' }),
    mediaManagement: z.int().meta({ description: 'Number of drifted media management configs' }),
  }),
})

export type StatusArrDrift = z.infer<typeof StatusArrDriftSchema>

export const StatusJobsSchema = z.object({
  active: z.int().meta({ description: 'Number of currently running jobs' }),
  queued: z.int().meta({ description: 'Number of queued jobs' }),
  nextRunAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Earliest scheduled job run time' }),
})

export type StatusJobs = z.infer<typeof StatusJobsSchema>

export const StatusBackupsSchema = z.object({
  enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
  lastBackupAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Timestamp of last backup' }),
})

export type StatusBackups = z.infer<typeof StatusBackupsSchema>

export const StatusAnnouncementsSchema = z.object({
  unread: z
    .int()
    .meta({
      description:
        "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
    }),
})

export type StatusAnnouncements = z.infer<typeof StatusAnnouncementsSchema>

export const AnnouncementSeveritySchema = z
  .enum(['info', 'warning', 'critical'])
  .meta({ description: 'Severity level. `critical` is reserved for genuine break-glass messages.' })

export type AnnouncementSeverity = z.infer<typeof AnnouncementSeveritySchema>

export const AnnouncementSummarySchema = z
  .object({
    id: z.string().meta({ description: 'ULID, immutable once published.' }),
    title: z.string(),
    severity: z
      .enum(['info', 'warning', 'critical'])
      .meta({
        description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
      }),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO-8601 UTC. Drives sort order.' }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Null = no expiry.' }),
    minVersion: z
      .string()
      .nullable()
      .meta({ description: 'Minimum running version for this announcement to apply.' }),
    maxVersion: z
      .string()
      .nullable()
      .meta({ description: 'Maximum running version for this announcement to apply.' }),
    link: z.url().nullable().meta({ description: 'Optional external "Read more" URL.' }),
    readAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the announcement was opened in the app. Null = unread.' }),
  })
  .meta({ description: 'Announcement without body. Returned by the list endpoint.' })

export type AnnouncementSummary = z.infer<typeof AnnouncementSummarySchema>

export const AnnouncementDetailSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    severity: z
      .enum(['info', 'warning', 'critical'])
      .meta({
        description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
      }),
    publishedAt: z.iso.datetime({ offset: true }),
    expiresAt: z.iso.datetime({ offset: true }).nullable(),
    minVersion: z.string().nullable(),
    maxVersion: z.string().nullable(),
    link: z.url().nullable(),
    readAt: z.iso.datetime({ offset: true }).nullable(),
    body: z
      .string()
      .nullable()
      .meta({
        description:
          'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
      }),
  })
  .meta({
    description: 'Announcement with the full markdown body. Returned by the detail endpoint.',
  })

export type AnnouncementDetail = z.infer<typeof AnnouncementDetailSchema>

export const ArrTypeSchema = z
  .enum(['radarr', 'sonarr'])
  .meta({ description: 'Type of Arr instance' })

export type ArrType = z.infer<typeof ArrTypeSchema>

export const CustomFormatRefSchema = z.object({
  id: z.int().meta({ description: 'Custom format ID' }),
  name: z.string().meta({ description: 'Custom format name' }),
})

export type CustomFormatRef = z.infer<typeof CustomFormatRefSchema>

export const ScoreBreakdownItemSchema = z.object({
  name: z.string().meta({ description: 'Custom format name' }),
  score: z.int().meta({ description: 'Score assigned by the quality profile' }),
})

export type ScoreBreakdownItem = z.infer<typeof ScoreBreakdownItemSchema>

export const ArrInstanceSchema = z.object({
  id: z.int().meta({ description: 'Instance ID' }),
  name: z.string().meta({ description: 'Display name' }),
  type: z.enum(['radarr', 'sonarr']).meta({ description: 'Type of Arr instance' }),
  url: z.string().meta({ description: "Instance URL used by Profilarr's backend for API calls" }),
  external_url: z
    .string()
    .nullable()
    .meta({
      description:
        'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
      examples: ['https://radarr.example.com'],
    })
    .exactOptional(),
  tags: z.string().nullable().meta({ description: 'JSON array of tags' }).exactOptional(),
  enabled: z.int().meta({ description: 'Whether the instance is active (0 or 1)' }),
  library_refresh_interval: z
    .int()
    .meta({ description: 'Library cache refresh interval in minutes (0 = manual)' }),
  library_last_refreshed_at: z
    .string()
    .nullable()
    .meta({ description: 'Last library refresh timestamp' })
    .exactOptional(),
  detected_version: z
    .string()
    .nullable()
    .meta({
      description:
        'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
      examples: ['5.0.0.2569'],
    })
    .exactOptional(),
  detected_api: z
    .string()
    .nullable()
    .meta({
      description:
        "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
      examples: ['v5'],
    })
    .exactOptional(),
  detected_at: z
    .string()
    .nullable()
    .meta({ description: 'When the last successful version probe ran' })
    .exactOptional(),
  created_at: z.string().meta({ description: 'Creation timestamp' }),
  updated_at: z.string().meta({ description: 'Last update timestamp' }),
})

export type ArrInstance = z.infer<typeof ArrInstanceSchema>

export const DatabaseInstanceSchema = z.object({
  id: z.int().meta({ description: 'Database instance ID' }),
  uuid: z.uuid().meta({ description: 'Unique identifier' }),
  name: z.string().meta({ description: 'Display name' }),
  repository_url: z.string().meta({ description: 'GitHub repository URL' }),
  sync_strategy: z.int().meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
  auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
  enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
  is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
  local_ops_enabled: z.int().meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
  git_user_name: z
    .string()
    .nullable()
    .meta({ description: 'Git user name for commits' })
    .exactOptional(),
  git_user_email: z
    .string()
    .nullable()
    .meta({ description: 'Git user email for commits' })
    .exactOptional(),
  conflict_strategy: z
    .enum(['override', 'align', 'ask'])
    .meta({ description: 'How to handle conflicts between local tweaks and upstream updates' }),
  last_synced_at: z
    .string()
    .nullable()
    .meta({ description: 'Last successful sync timestamp' })
    .exactOptional(),
  created_at: z.string().meta({ description: 'Creation timestamp' }),
  updated_at: z.string().meta({ description: 'Last update timestamp' }),
  hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
})

export type DatabaseInstance = z.infer<typeof DatabaseInstanceSchema>

export const CreateDatabaseInputSchema = z.object({
  name: z.string().meta({ description: 'Display name (must be unique)' }),
  repository_url: z.string().meta({ description: 'GitHub repository URL' }),
  branch: z
    .string()
    .meta({ description: "Git branch to clone (defaults to remote's default branch)" })
    .exactOptional(),
  personal_access_token: z
    .string()
    .meta({ description: 'GitHub PAT for private repos and push access' })
    .exactOptional(),
  git_user_name: z
    .string()
    .meta({ description: 'Required when personal_access_token is set' })
    .exactOptional(),
  git_user_email: z
    .string()
    .meta({ description: 'Required when personal_access_token is set' })
    .exactOptional(),
  sync_strategy: z
    .int()
    .default(0)
    .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' })
    .exactOptional(),
  auto_pull: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to automatically pull updates' })
    .exactOptional(),
  local_ops_enabled: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Force writes to local user ops even with a PAT (requires personal_access_token)',
    })
    .exactOptional(),
  conflict_strategy: z
    .enum(['override', 'align', 'ask'])
    .default('override')
    .meta({
      description:
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
    })
    .exactOptional(),
})

export type CreateDatabaseInput = z.infer<typeof CreateDatabaseInputSchema>

export const UpdateDatabaseInputSchema = z
  .object({
    name: z.string().meta({ description: 'Display name (must be unique)' }).exactOptional(),
    personal_access_token: z
      .string()
      .meta({ description: 'GitHub PAT for private repos and push access' })
      .exactOptional(),
    git_user_name: z
      .string()
      .meta({ description: 'Required when personal_access_token is set' })
      .exactOptional(),
    git_user_email: z
      .string()
      .meta({ description: 'Required when personal_access_token is set' })
      .exactOptional(),
    sync_strategy: z
      .int()
      .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' })
      .exactOptional(),
    auto_pull: z
      .boolean()
      .meta({ description: 'Whether to automatically pull updates' })
      .exactOptional(),
    local_ops_enabled: z
      .boolean()
      .meta({
        description:
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
      })
      .exactOptional(),
    conflict_strategy: z
      .enum(['override', 'align', 'ask'])
      .meta({
        description:
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      })
      .exactOptional(),
  })
  .meta({ description: 'All fields are optional. Unknown fields are silently ignored.' })

export type UpdateDatabaseInput = z.infer<typeof UpdateDatabaseInputSchema>

export const SyncTriggerResponseSchema = z.object({
  jobId: z.int().meta({ description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}' }),
})

export type SyncTriggerResponse = z.infer<typeof SyncTriggerResponseSchema>

export const JobStatusSchema = z
  .enum(['queued', 'running', 'success', 'failed', 'cancelled'])
  .meta({ description: 'Current state of the job in the queue' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobSourceSchema = z
  .enum(['manual', 'schedule', 'system'])
  .meta({ description: 'How the job was triggered' })

export type JobSource = z.infer<typeof JobSourceSchema>

export const JobRunResultSchema = z.object({
  status: z
    .enum(['success', 'failure', 'skipped', 'cancelled'])
    .meta({ description: 'Outcome of the job execution' }),
  output: z.string().nullable().meta({ description: 'Human-readable output from the handler' }),
  error: z.string().nullable().meta({ description: 'Error message if the job failed' }),
  durationMs: z.int().meta({ description: 'Execution time in milliseconds' }),
})

export type JobRunResult = z.infer<typeof JobRunResultSchema>

export const JobResponseSchema = z.object({
  id: z.int().meta({ description: 'Job queue ID' }),
  jobType: z.string().meta({ description: 'Job type identifier (e.g. backup.create, arr.sync)' }),
  status: z
    .enum(['queued', 'running', 'success', 'failed', 'cancelled'])
    .meta({ description: 'Current state of the job in the queue' }),
  source: z
    .enum(['manual', 'schedule', 'system'])
    .meta({ description: 'How the job was triggered' }),
  createdAt: z.string().meta({ description: 'When the job was enqueued' }),
  startedAt: z
    .string()
    .nullable()
    .meta({ description: 'When execution started (null if still queued)' }),
  finishedAt: z
    .string()
    .nullable()
    .meta({ description: 'When execution finished (null if not yet complete)' }),
  result: z
    .xor([
      z.object({
        status: z
          .enum(['success', 'failure', 'skipped', 'cancelled'])
          .meta({ description: 'Outcome of the job execution' }),
        output: z
          .string()
          .nullable()
          .meta({ description: 'Human-readable output from the handler' }),
        error: z.string().nullable().meta({ description: 'Error message if the job failed' }),
        durationMs: z.int().meta({ description: 'Execution time in milliseconds' }),
      }),
      z.null(),
    ])
    .meta({ description: 'Latest run result, or null if the job has not executed yet' }),
})

export type JobResponse = z.infer<typeof JobResponseSchema>

export const BackupFileSchema = z.object({
  filename: z
    .string()
    .meta({
      description: 'Backup archive filename',
      examples: ['backup-2026-03-15-100005.tar.gz'],
    }),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'File modification time (when the backup was created)' }),
  size: z.int().meta({ description: 'File size in bytes' }),
  sizeFormatted: z
    .string()
    .meta({ description: 'Human-readable file size', examples: ['12.34 MB'] }),
})

export type BackupFile = z.infer<typeof BackupFileSchema>

export const BackupCreateResponseSchema = z.object({
  jobId: z.int().meta({ description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.' }),
})

export type BackupCreateResponse = z.infer<typeof BackupCreateResponseSchema>

export const BackupUploadResponseSchema = z.object({
  filename: z.string().meta({ description: 'Stored filename (may differ from upload name)' }),
  size: z.int().meta({ description: 'File size in bytes' }),
  sizeFormatted: z.string().meta({ description: 'Human-readable file size' }),
})

export type BackupUploadResponse = z.infer<typeof BackupUploadResponseSchema>

export const BackupSettingsSchema = z.object({
  schedule: z
    .enum(['hourly', 'daily', 'weekly', 'monthly'])
    .meta({ description: 'How often automatic backups run' }),
  retentionDays: z
    .int()
    .min(1)
    .max(365)
    .meta({ description: 'Days to keep backups before cleanup deletes them' }),
  enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
  includeDatabase: z.boolean().meta({ description: 'Whether to include the database in backups' }),
  compressionEnabled: z.boolean().meta({ description: 'Whether backup compression is enabled' }),
})

export type BackupSettings = z.infer<typeof BackupSettingsSchema>

export const BackupSettingsUpdateSchema = z
  .object({
    schedule: z.enum(['hourly', 'daily', 'weekly', 'monthly']).exactOptional(),
    retentionDays: z.int().min(1).max(365).exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  .meta({ description: 'All fields are optional. Only provided fields are updated.' })

export type BackupSettingsUpdate = z.infer<typeof BackupSettingsUpdateSchema>

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-Api-Key',
  description:
    "API key for programmatic access. Create keys in Settings > Security.\n\nEach key has either full access or per-area access. Areas match the\ntags in this spec, and each operation's `x-permission` says whether it\nneeds `read` or `write` access to its area. Write access includes\nread. A key without the required access gets 403, and an expired key\ngets 401.\n",
}
export const SessionSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'session',
  description: 'Session cookie set after browser login.',
}

export const getArrHandler = defineHandler({
  response: z.array(
    z.object({
      id: z.int().meta({ description: 'Instance ID' }),
      name: z.string().meta({ description: 'Display name' }),
      type: z.enum(['radarr', 'sonarr']).meta({ description: 'Type of Arr instance' }),
      url: z
        .string()
        .meta({ description: "Instance URL used by Profilarr's backend for API calls" }),
      external_url: z
        .string()
        .nullable()
        .meta({
          description:
            'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
          examples: ['https://radarr.example.com'],
        })
        .exactOptional(),
      tags: z.string().nullable().meta({ description: 'JSON array of tags' }).exactOptional(),
      enabled: z.int().meta({ description: 'Whether the instance is active (0 or 1)' }),
      library_refresh_interval: z
        .int()
        .meta({ description: 'Library cache refresh interval in minutes (0 = manual)' }),
      library_last_refreshed_at: z
        .string()
        .nullable()
        .meta({ description: 'Last library refresh timestamp' })
        .exactOptional(),
      detected_version: z
        .string()
        .nullable()
        .meta({
          description:
            'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
          examples: ['5.0.0.2569'],
        })
        .exactOptional(),
      detected_api: z
        .string()
        .nullable()
        .meta({
          description:
            "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
          examples: ['v5'],
        })
        .exactOptional(),
      detected_at: z
        .string()
        .nullable()
        .meta({ description: 'When the last successful version probe ran' })
        .exactOptional(),
      created_at: z.string().meta({ description: 'Creation timestamp' }),
      updated_at: z.string().meta({ description: 'Last update timestamp' }),
    }),
  ),
})

export const getDatabasesHandler = defineHandler({
  response: z.array(
    z.object({
      id: z.int().meta({ description: 'Database instance ID' }),
      uuid: z.uuid().meta({ description: 'Unique identifier' }),
      name: z.string().meta({ description: 'Display name' }),
      repository_url: z.string().meta({ description: 'GitHub repository URL' }),
      sync_strategy: z
        .int()
        .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
      auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
      enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
      is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
      local_ops_enabled: z
        .int()
        .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
      git_user_name: z
        .string()
        .nullable()
        .meta({ description: 'Git user name for commits' })
        .exactOptional(),
      git_user_email: z
        .string()
        .nullable()
        .meta({ description: 'Git user email for commits' })
        .exactOptional(),
      conflict_strategy: z
        .enum(['override', 'align', 'ask'])
        .meta({ description: 'How to handle conflicts between local tweaks and upstream updates' }),
      last_synced_at: z
        .string()
        .nullable()
        .meta({ description: 'Last successful sync timestamp' })
        .exactOptional(),
      created_at: z.string().meta({ description: 'Creation timestamp' }),
      updated_at: z.string().meta({ description: 'Last update timestamp' }),
      hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
    }),
  ),
})

export const postDatabasesHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'Display name (must be unique)' }),
    repository_url: z.string().meta({ description: 'GitHub repository URL' }),
    branch: z
      .string()
      .meta({ description: "Git branch to clone (defaults to remote's default branch)" })
      .exactOptional(),
    personal_access_token: z
      .string()
      .meta({ description: 'GitHub PAT for private repos and push access' })
      .exactOptional(),
    git_user_name: z
      .string()
      .meta({ description: 'Required when personal_access_token is set' })
      .exactOptional(),
    git_user_email: z
      .string()
      .meta({ description: 'Required when personal_access_token is set' })
      .exactOptional(),
    sync_strategy: z
      .int()
      .default(0)
      .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' })
      .exactOptional(),
    auto_pull: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether to automatically pull updates' })
      .exactOptional(),
    local_ops_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
      })
      .exactOptional(),
    conflict_strategy: z
      .enum(['override', 'align', 'ask'])
      .default('override')
      .meta({
        description:
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z.int().meta({ description: 'Database instance ID' }),
    uuid: z.uuid().meta({ description: 'Unique identifier' }),
    name: z.string().meta({ description: 'Display name' }),
    repository_url: z.string().meta({ description: 'GitHub repository URL' }),
    sync_strategy: z.int().meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
    auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
    enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
    is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
    local_ops_enabled: z
      .int()
      .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
    git_user_name: z
      .string()
      .nullable()
      .meta({ description: 'Git user name for commits' })
      .exactOptional(),
    git_user_email: z
      .string()
      .nullable()
      .meta({ description: 'Git user email for commits' })
      .exactOptional(),
    conflict_strategy: z
      .enum(['override', 'align', 'ask'])
      .meta({ description: 'How to handle conflicts between local tweaks and upstream updates' }),
    last_synced_at: z
      .string()
      .nullable()
      .meta({ description: 'Last successful sync timestamp' })
      .exactOptional(),
    created_at: z.string().meta({ description: 'Creation timestamp' }),
    updated_at: z.string().meta({ description: 'Last update timestamp' }),
    hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
  }),
})

export const getDatabasesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    id: z.int().meta({ description: 'Database instance ID' }),
    uuid: z.uuid().meta({ description: 'Unique identifier' }),
    name: z.string().meta({ description: 'Display name' }),
    repository_url: z.string().meta({ description: 'GitHub repository URL' }),
    sync_strategy: z.int().meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
    auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
    enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
    is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
    local_ops_enabled: z
      .int()
      .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
    git_user_name: z
      .string()
      .nullable()
      .meta({ description: 'Git user name for commits' })
      .exactOptional(),
    git_user_email: z
      .string()
      .nullable()
      .meta({ description: 'Git user email for commits' })
      .exactOptional(),
    conflict_strategy: z
      .enum(['override', 'align', 'ask'])
      .meta({ description: 'How to handle conflicts between local tweaks and upstream updates' }),
    last_synced_at: z
      .string()
      .nullable()
      .meta({ description: 'Last successful sync timestamp' })
      .exactOptional(),
    created_at: z.string().meta({ description: 'Creation timestamp' }),
    updated_at: z.string().meta({ description: 'Last update timestamp' }),
    hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
  }),
})

export const deleteDatabasesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDatabasesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z
    .object({
      name: z.string().meta({ description: 'Display name (must be unique)' }).exactOptional(),
      personal_access_token: z
        .string()
        .meta({ description: 'GitHub PAT for private repos and push access' })
        .exactOptional(),
      git_user_name: z
        .string()
        .meta({ description: 'Required when personal_access_token is set' })
        .exactOptional(),
      git_user_email: z
        .string()
        .meta({ description: 'Required when personal_access_token is set' })
        .exactOptional(),
      sync_strategy: z
        .int()
        .meta({ description: 'Auto-sync interval in minutes (0 = manual only)' })
        .exactOptional(),
      auto_pull: z
        .boolean()
        .meta({ description: 'Whether to automatically pull updates' })
        .exactOptional(),
      local_ops_enabled: z
        .boolean()
        .meta({
          description:
            'Force writes to local user ops even with a PAT (requires personal_access_token)',
        })
        .exactOptional(),
      conflict_strategy: z
        .enum(['override', 'align', 'ask'])
        .meta({
          description:
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        })
        .exactOptional(),
    })
    .meta({ description: 'All fields are optional. Unknown fields are silently ignored.' }),
  response: z.object({
    id: z.int().meta({ description: 'Database instance ID' }),
    uuid: z.uuid().meta({ description: 'Unique identifier' }),
    name: z.string().meta({ description: 'Display name' }),
    repository_url: z.string().meta({ description: 'GitHub repository URL' }),
    sync_strategy: z.int().meta({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
    auto_pull: z.int().meta({ description: 'Whether to automatically pull updates (0 or 1)' }),
    enabled: z.int().meta({ description: 'Whether the database is active (0 or 1)' }),
    is_private: z.int().meta({ description: 'Whether the repository is private (0 or 1)' }),
    local_ops_enabled: z
      .int()
      .meta({ description: 'Whether local ops editing is enabled (0 or 1)' }),
    git_user_name: z
      .string()
      .nullable()
      .meta({ description: 'Git user name for commits' })
      .exactOptional(),
    git_user_email: z
      .string()
      .nullable()
      .meta({ description: 'Git user email for commits' })
      .exactOptional(),
    conflict_strategy: z
      .enum(['override', 'align', 'ask'])
      .meta({ description: 'How to handle conflicts between local tweaks and upstream updates' }),
    last_synced_at: z
      .string()
      .nullable()
      .meta({ description: 'Last successful sync timestamp' })
      .exactOptional(),
    created_at: z.string().meta({ description: 'Creation timestamp' }),
    updated_at: z.string().meta({ description: 'Last update timestamp' }),
    hasPat: z.boolean().meta({ description: 'Whether a personal access token is configured' }),
  }),
})

export const postDatabasesIdSyncHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    jobId: z.int().meta({ description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}' }),
  }),
})

export const getHealthHandler = defineHandler({
  response: z.object({
    status: z
      .enum(['healthy', 'degraded', 'unhealthy'])
      .meta({ description: 'Overall health status' }),
    timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Current server time' }),
  }),
})

export const getStatusHandler = defineHandler({
  response: z.object({
    version: z.string().meta({ description: 'Application version' }),
    uptime: z.int().meta({ description: 'Server uptime in seconds' }),
    timezone: z.string().meta({ description: 'Server timezone (IANA, e.g. "America/New_York")' }),
    databases: z.array(
      z.object({
        id: z.int().meta({ description: 'Database instance ID' }),
        name: z.string().meta({ description: 'Display name' }),
        enabled: z.boolean().meta({ description: 'Whether the database is active' }),
        lastSyncedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Last successful sync check timestamp' }),
        syncStrategy: z.enum(['manual', 'auto']).meta({ description: 'Sync strategy' }),
        counts: z.object({
          customFormats: z.int().meta({ description: 'Number of custom formats' }),
          qualityProfiles: z.int().meta({ description: 'Number of quality profiles' }),
          regularExpressions: z.int().meta({ description: 'Number of regular expressions' }),
          delayProfiles: z.int().meta({ description: 'Number of delay profiles' }),
        }),
      }),
    ),
    arrs: z.array(
      z.object({
        id: z.int().meta({ description: 'Arr instance ID' }),
        name: z.string().meta({ description: 'Display name' }),
        type: z.enum(['radarr', 'sonarr']).meta({ description: 'Arr application type' }),
        enabled: z.boolean().meta({ description: 'Whether the instance is active' }),
        sync: z.object({
          qualityProfiles: z.object({
            count: z.int().meta({ description: 'Number of synced quality profiles' }),
            status: z
              .string()
              .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
            lastSyncedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'Last successful sync timestamp' }),
          }),
          delayProfiles: z.object({
            configured: z
              .boolean()
              .meta({ description: 'Whether this sync section has been configured' }),
            status: z
              .string()
              .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
            lastSyncedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'Last successful sync timestamp' }),
          }),
          mediaManagement: z.object({
            configured: z
              .boolean()
              .meta({ description: 'Whether this sync section has been configured' }),
            status: z
              .string()
              .meta({ description: 'Sync status (idle, pending, in_progress, failed)' }),
            lastSyncedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'Last successful sync timestamp' }),
          }),
        }),
        drift: z
          .xor([
            z.object({
              lastCheckedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When drift was last checked' }),
              drifted: z.boolean().meta({ description: 'Whether any section has drifted' }),
              details: z.object({
                qualityProfiles: z
                  .int()
                  .meta({ description: 'Number of drifted quality profiles' }),
                delayProfiles: z.int().meta({ description: 'Number of drifted delay profiles' }),
                mediaManagement: z
                  .int()
                  .meta({ description: 'Number of drifted media management configs' }),
              }),
            }),
            z.null(),
          ])
          .meta({ description: 'Drift detection result (null until implemented)' }),
      }),
    ),
    jobs: z.object({
      active: z.int().meta({ description: 'Number of currently running jobs' }),
      queued: z.int().meta({ description: 'Number of queued jobs' }),
      nextRunAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Earliest scheduled job run time' }),
    }),
    backups: z.object({
      enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
      lastBackupAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Timestamp of last backup' }),
    }),
    announcements: z.object({
      unread: z
        .int()
        .meta({
          description:
            "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
        }),
    }),
  }),
})

export const getOpenapiJsonHandler = defineHandler({ response: z.object({}) })

export const getJobsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    id: z.int().meta({ description: 'Job queue ID' }),
    jobType: z.string().meta({ description: 'Job type identifier (e.g. backup.create, arr.sync)' }),
    status: z
      .enum(['queued', 'running', 'success', 'failed', 'cancelled'])
      .meta({ description: 'Current state of the job in the queue' }),
    source: z
      .enum(['manual', 'schedule', 'system'])
      .meta({ description: 'How the job was triggered' }),
    createdAt: z.string().meta({ description: 'When the job was enqueued' }),
    startedAt: z
      .string()
      .nullable()
      .meta({ description: 'When execution started (null if still queued)' }),
    finishedAt: z
      .string()
      .nullable()
      .meta({ description: 'When execution finished (null if not yet complete)' }),
    result: z
      .xor([
        z.object({
          status: z
            .enum(['success', 'failure', 'skipped', 'cancelled'])
            .meta({ description: 'Outcome of the job execution' }),
          output: z
            .string()
            .nullable()
            .meta({ description: 'Human-readable output from the handler' }),
          error: z.string().nullable().meta({ description: 'Error message if the job failed' }),
          durationMs: z.int().meta({ description: 'Execution time in milliseconds' }),
        }),
        z.null(),
      ])
      .meta({ description: 'Latest run result, or null if the job has not executed yet' }),
  }),
})

export const getBackupsHandler = defineHandler({
  response: z.array(
    z.object({
      filename: z
        .string()
        .meta({
          description: 'Backup archive filename',
          examples: ['backup-2026-03-15-100005.tar.gz'],
        }),
      created: z.iso
        .datetime({ offset: true })
        .meta({ description: 'File modification time (when the backup was created)' }),
      size: z.int().meta({ description: 'File size in bytes' }),
      sizeFormatted: z
        .string()
        .meta({ description: 'Human-readable file size', examples: ['12.34 MB'] }),
    }),
  ),
})

export const postBackupsHandler = defineHandler({
  response: z.object({
    jobId: z.int().meta({ description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.' }),
  }),
})

export const getBackupsFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
})

export const deleteBackupsFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
  response: z.object({ success: z.boolean().meta({ examples: [true] }) }),
})

export const postBackupsUploadHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'The `.tar.gz` backup archive to upload' }),
  }),
  response: z.object({
    filename: z.string().meta({ description: 'Stored filename (may differ from upload name)' }),
    size: z.int().meta({ description: 'File size in bytes' }),
    sizeFormatted: z.string().meta({ description: 'Human-readable file size' }),
  }),
})

export const getBackupsSettingsHandler = defineHandler({
  response: z.object({
    schedule: z
      .enum(['hourly', 'daily', 'weekly', 'monthly'])
      .meta({ description: 'How often automatic backups run' }),
    retentionDays: z
      .int()
      .min(1)
      .max(365)
      .meta({ description: 'Days to keep backups before cleanup deletes them' }),
    enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
    includeDatabase: z
      .boolean()
      .meta({ description: 'Whether to include the database in backups' }),
    compressionEnabled: z.boolean().meta({ description: 'Whether backup compression is enabled' }),
  }),
})

export const patchBackupsSettingsHandler = defineHandler({
  json: z
    .object({
      schedule: z.enum(['hourly', 'daily', 'weekly', 'monthly']).exactOptional(),
      retentionDays: z.int().min(1).max(365).exactOptional(),
      enabled: z.boolean().exactOptional(),
    })
    .meta({ description: 'All fields are optional. Only provided fields are updated.' }),
  response: z.object({
    schedule: z
      .enum(['hourly', 'daily', 'weekly', 'monthly'])
      .meta({ description: 'How often automatic backups run' }),
    retentionDays: z
      .int()
      .min(1)
      .max(365)
      .meta({ description: 'Days to keep backups before cleanup deletes them' }),
    enabled: z.boolean().meta({ description: 'Whether automatic backups are enabled' }),
    includeDatabase: z
      .boolean()
      .meta({ description: 'Whether to include the database in backups' }),
    compressionEnabled: z.boolean().meta({ description: 'Whether backup compression is enabled' }),
  }),
})

export const getAnnouncementsHandler = defineHandler({
  response: z.array(
    z
      .object({
        id: z.string().meta({ description: 'ULID, immutable once published.' }),
        title: z.string(),
        severity: z
          .enum(['info', 'warning', 'critical'])
          .meta({
            description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
          }),
        publishedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'ISO-8601 UTC. Drives sort order.' }),
        expiresAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Null = no expiry.' }),
        minVersion: z
          .string()
          .nullable()
          .meta({ description: 'Minimum running version for this announcement to apply.' }),
        maxVersion: z
          .string()
          .nullable()
          .meta({ description: 'Maximum running version for this announcement to apply.' }),
        link: z.url().nullable().meta({ description: 'Optional external "Read more" URL.' }),
        readAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the announcement was opened in the app. Null = unread.' }),
      })
      .meta({ description: 'Announcement without body. Returned by the list endpoint.' }),
  ),
})

export const getAnnouncementsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z
    .object({
      id: z.string(),
      title: z.string(),
      severity: z
        .enum(['info', 'warning', 'critical'])
        .meta({
          description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
        }),
      publishedAt: z.iso.datetime({ offset: true }),
      expiresAt: z.iso.datetime({ offset: true }).nullable(),
      minVersion: z.string().nullable(),
      maxVersion: z.string().nullable(),
      link: z.url().nullable(),
      readAt: z.iso.datetime({ offset: true }).nullable(),
      body: z
        .string()
        .nullable()
        .meta({
          description:
            'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
        }),
    })
    .meta({
      description: 'Announcement with the full markdown body. Returned by the detail endpoint.',
    }),
})
