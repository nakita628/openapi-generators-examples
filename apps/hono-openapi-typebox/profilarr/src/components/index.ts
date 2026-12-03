import { Type, type Static } from 'typebox'

export const HealthStatusSchema = Type.Union(
  [Type.Literal('healthy'), Type.Literal('degraded'), Type.Literal('unhealthy')],
  { ref: 'HealthStatus', description: 'Overall health status' },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const ErrorResponseSchema = Type.Object(
  { error: Type.String({ description: 'Error message', examples: ['Unauthorized'] }) },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const HealthCheckResponseSchema = Type.Object(
  {
    status: Type.Union(
      [Type.Literal('healthy'), Type.Literal('degraded'), Type.Literal('unhealthy')],
      { description: 'Overall health status' },
    ),
    timestamp: Type.String({ format: 'date-time', description: 'Current server time' }),
  },
  { ref: 'HealthCheckResponse' },
)

export type HealthCheckResponse = Static<typeof HealthCheckResponseSchema>

export const StatusResponseSchema = Type.Object(
  {
    version: Type.String({ description: 'Application version' }),
    uptime: Type.Integer({ description: 'Server uptime in seconds' }),
    timezone: Type.String({ description: 'Server timezone (IANA, e.g. "America/New_York")' }),
    databases: Type.Array(
      Type.Object({
        id: Type.Integer({ description: 'Database instance ID' }),
        name: Type.String({ description: 'Display name' }),
        enabled: Type.Boolean({ description: 'Whether the database is active' }),
        lastSyncedAt: Type.Union([
          Type.String({ format: 'date-time', description: 'Last successful sync check timestamp' }),
          Type.Null(),
        ]),
        syncStrategy: Type.Union([Type.Literal('manual'), Type.Literal('auto')], {
          description: 'Sync strategy',
        }),
        counts: Type.Object({
          customFormats: Type.Integer({ description: 'Number of custom formats' }),
          qualityProfiles: Type.Integer({ description: 'Number of quality profiles' }),
          regularExpressions: Type.Integer({ description: 'Number of regular expressions' }),
          delayProfiles: Type.Integer({ description: 'Number of delay profiles' }),
        }),
      }),
    ),
    arrs: Type.Array(
      Type.Object({
        id: Type.Integer({ description: 'Arr instance ID' }),
        name: Type.String({ description: 'Display name' }),
        type: Type.Union([Type.Literal('radarr'), Type.Literal('sonarr')], {
          description: 'Arr application type',
        }),
        enabled: Type.Boolean({ description: 'Whether the instance is active' }),
        sync: Type.Object({
          qualityProfiles: Type.Object({
            count: Type.Integer({ description: 'Number of synced quality profiles' }),
            status: Type.String({
              description: 'Sync status (idle, pending, in_progress, failed)',
            }),
            lastSyncedAt: Type.Union([
              Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
              Type.Null(),
            ]),
          }),
          delayProfiles: Type.Object({
            configured: Type.Boolean({
              description: 'Whether this sync section has been configured',
            }),
            status: Type.String({
              description: 'Sync status (idle, pending, in_progress, failed)',
            }),
            lastSyncedAt: Type.Union([
              Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
              Type.Null(),
            ]),
          }),
          mediaManagement: Type.Object({
            configured: Type.Boolean({
              description: 'Whether this sync section has been configured',
            }),
            status: Type.String({
              description: 'Sync status (idle, pending, in_progress, failed)',
            }),
            lastSyncedAt: Type.Union([
              Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
              Type.Null(),
            ]),
          }),
        }),
        drift: Type.Union(
          [
            Type.Object({
              lastCheckedAt: Type.String({
                format: 'date-time',
                description: 'When drift was last checked',
              }),
              drifted: Type.Boolean({ description: 'Whether any section has drifted' }),
              details: Type.Object({
                qualityProfiles: Type.Integer({
                  description: 'Number of drifted quality profiles',
                }),
                delayProfiles: Type.Integer({ description: 'Number of drifted delay profiles' }),
                mediaManagement: Type.Integer({
                  description: 'Number of drifted media management configs',
                }),
              }),
            }),
            Type.Null(),
          ],
          { description: 'Drift detection result (null until implemented)' },
        ),
      }),
    ),
    jobs: Type.Object({
      active: Type.Integer({ description: 'Number of currently running jobs' }),
      queued: Type.Integer({ description: 'Number of queued jobs' }),
      nextRunAt: Type.Union([
        Type.String({ format: 'date-time', description: 'Earliest scheduled job run time' }),
        Type.Null(),
      ]),
    }),
    backups: Type.Object({
      enabled: Type.Boolean({ description: 'Whether automatic backups are enabled' }),
      lastBackupAt: Type.Union([
        Type.String({ format: 'date-time', description: 'Timestamp of last backup' }),
        Type.Null(),
      ]),
    }),
    announcements: Type.Object({
      unread: Type.Integer({
        description:
          "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
      }),
    }),
  },
  { ref: 'StatusResponse' },
)

export type StatusResponse = Static<typeof StatusResponseSchema>

export const StatusDatabaseSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Database instance ID' }),
    name: Type.String({ description: 'Display name' }),
    enabled: Type.Boolean({ description: 'Whether the database is active' }),
    lastSyncedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Last successful sync check timestamp' }),
      Type.Null(),
    ]),
    syncStrategy: Type.Union([Type.Literal('manual'), Type.Literal('auto')], {
      description: 'Sync strategy',
    }),
    counts: Type.Object({
      customFormats: Type.Integer({ description: 'Number of custom formats' }),
      qualityProfiles: Type.Integer({ description: 'Number of quality profiles' }),
      regularExpressions: Type.Integer({ description: 'Number of regular expressions' }),
      delayProfiles: Type.Integer({ description: 'Number of delay profiles' }),
    }),
  },
  { ref: 'StatusDatabase' },
)

export type StatusDatabase = Static<typeof StatusDatabaseSchema>

export const StatusDatabaseCountsSchema = Type.Object(
  {
    customFormats: Type.Integer({ description: 'Number of custom formats' }),
    qualityProfiles: Type.Integer({ description: 'Number of quality profiles' }),
    regularExpressions: Type.Integer({ description: 'Number of regular expressions' }),
    delayProfiles: Type.Integer({ description: 'Number of delay profiles' }),
  },
  { ref: 'StatusDatabaseCounts' },
)

export type StatusDatabaseCounts = Static<typeof StatusDatabaseCountsSchema>

export const StatusArrSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Arr instance ID' }),
    name: Type.String({ description: 'Display name' }),
    type: Type.Union([Type.Literal('radarr'), Type.Literal('sonarr')], {
      description: 'Arr application type',
    }),
    enabled: Type.Boolean({ description: 'Whether the instance is active' }),
    sync: Type.Object({
      qualityProfiles: Type.Object({
        count: Type.Integer({ description: 'Number of synced quality profiles' }),
        status: Type.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
        lastSyncedAt: Type.Union([
          Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
          Type.Null(),
        ]),
      }),
      delayProfiles: Type.Object({
        configured: Type.Boolean({ description: 'Whether this sync section has been configured' }),
        status: Type.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
        lastSyncedAt: Type.Union([
          Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
          Type.Null(),
        ]),
      }),
      mediaManagement: Type.Object({
        configured: Type.Boolean({ description: 'Whether this sync section has been configured' }),
        status: Type.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
        lastSyncedAt: Type.Union([
          Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
          Type.Null(),
        ]),
      }),
    }),
    drift: Type.Union(
      [
        Type.Object({
          lastCheckedAt: Type.String({
            format: 'date-time',
            description: 'When drift was last checked',
          }),
          drifted: Type.Boolean({ description: 'Whether any section has drifted' }),
          details: Type.Object({
            qualityProfiles: Type.Integer({ description: 'Number of drifted quality profiles' }),
            delayProfiles: Type.Integer({ description: 'Number of drifted delay profiles' }),
            mediaManagement: Type.Integer({
              description: 'Number of drifted media management configs',
            }),
          }),
        }),
        Type.Null(),
      ],
      { description: 'Drift detection result (null until implemented)' },
    ),
  },
  { ref: 'StatusArr' },
)

export type StatusArr = Static<typeof StatusArrSchema>

export const StatusArrSyncSchema = Type.Object(
  {
    qualityProfiles: Type.Object({
      count: Type.Integer({ description: 'Number of synced quality profiles' }),
      status: Type.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
      lastSyncedAt: Type.Union([
        Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
        Type.Null(),
      ]),
    }),
    delayProfiles: Type.Object({
      configured: Type.Boolean({ description: 'Whether this sync section has been configured' }),
      status: Type.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
      lastSyncedAt: Type.Union([
        Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
        Type.Null(),
      ]),
    }),
    mediaManagement: Type.Object({
      configured: Type.Boolean({ description: 'Whether this sync section has been configured' }),
      status: Type.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
      lastSyncedAt: Type.Union([
        Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
        Type.Null(),
      ]),
    }),
  },
  { ref: 'StatusArrSync' },
)

export type StatusArrSync = Static<typeof StatusArrSyncSchema>

export const StatusArrSyncQualityProfilesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Number of synced quality profiles' }),
    status: Type.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
    lastSyncedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
      Type.Null(),
    ]),
  },
  { ref: 'StatusArrSyncQualityProfiles' },
)

export type StatusArrSyncQualityProfiles = Static<typeof StatusArrSyncQualityProfilesSchema>

export const StatusArrSyncSectionSchema = Type.Object(
  {
    configured: Type.Boolean({ description: 'Whether this sync section has been configured' }),
    status: Type.String({ description: 'Sync status (idle, pending, in_progress, failed)' }),
    lastSyncedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Last successful sync timestamp' }),
      Type.Null(),
    ]),
  },
  { ref: 'StatusArrSyncSection' },
)

export type StatusArrSyncSection = Static<typeof StatusArrSyncSectionSchema>

export const StatusArrDriftSchema = Type.Object(
  {
    lastCheckedAt: Type.String({ format: 'date-time', description: 'When drift was last checked' }),
    drifted: Type.Boolean({ description: 'Whether any section has drifted' }),
    details: Type.Object({
      qualityProfiles: Type.Integer({ description: 'Number of drifted quality profiles' }),
      delayProfiles: Type.Integer({ description: 'Number of drifted delay profiles' }),
      mediaManagement: Type.Integer({ description: 'Number of drifted media management configs' }),
    }),
  },
  { ref: 'StatusArrDrift' },
)

export type StatusArrDrift = Static<typeof StatusArrDriftSchema>

export const StatusJobsSchema = Type.Object(
  {
    active: Type.Integer({ description: 'Number of currently running jobs' }),
    queued: Type.Integer({ description: 'Number of queued jobs' }),
    nextRunAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Earliest scheduled job run time' }),
      Type.Null(),
    ]),
  },
  { ref: 'StatusJobs' },
)

export type StatusJobs = Static<typeof StatusJobsSchema>

export const StatusBackupsSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether automatic backups are enabled' }),
    lastBackupAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Timestamp of last backup' }),
      Type.Null(),
    ]),
  },
  { ref: 'StatusBackups' },
)

export type StatusBackups = Static<typeof StatusBackupsSchema>

export const StatusAnnouncementsSchema = Type.Object(
  {
    unread: Type.Integer({
      description:
        "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
    }),
  },
  { ref: 'StatusAnnouncements' },
)

export type StatusAnnouncements = Static<typeof StatusAnnouncementsSchema>

export const AnnouncementSeveritySchema = Type.Union(
  [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
  {
    ref: 'AnnouncementSeverity',
    description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
  },
)

export type AnnouncementSeverity = Static<typeof AnnouncementSeveritySchema>

export const AnnouncementSummarySchema = Type.Object(
  {
    id: Type.String({ description: 'ULID, immutable once published.' }),
    title: Type.String(),
    severity: Type.Union(
      [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
      { description: 'Severity level. `critical` is reserved for genuine break-glass messages.' },
    ),
    publishedAt: Type.String({
      format: 'date-time',
      description: 'ISO-8601 UTC. Drives sort order.',
    }),
    expiresAt: Type.Union([
      Type.String({ format: 'date-time', description: 'Null = no expiry.' }),
      Type.Null(),
    ]),
    minVersion: Type.Union([
      Type.String({ description: 'Minimum running version for this announcement to apply.' }),
      Type.Null(),
    ]),
    maxVersion: Type.Union([
      Type.String({ description: 'Maximum running version for this announcement to apply.' }),
      Type.Null(),
    ]),
    link: Type.Union([
      Type.String({ format: 'uri', description: 'Optional external "Read more" URL.' }),
      Type.Null(),
    ]),
    readAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When the announcement was opened in the app. Null = unread.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'AnnouncementSummary',
    description: 'Announcement without body. Returned by the list endpoint.',
  },
)

export type AnnouncementSummary = Static<typeof AnnouncementSummarySchema>

export const AnnouncementDetailSchema = Type.Object(
  {
    id: Type.String(),
    title: Type.String(),
    severity: Type.Union(
      [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
      { description: 'Severity level. `critical` is reserved for genuine break-glass messages.' },
    ),
    publishedAt: Type.String({ format: 'date-time' }),
    expiresAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    minVersion: Type.Union([Type.String(), Type.Null()]),
    maxVersion: Type.Union([Type.String(), Type.Null()]),
    link: Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    readAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    body: Type.Union([
      Type.String({
        description:
          'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'AnnouncementDetail',
    description: 'Announcement with the full markdown body. Returned by the detail endpoint.',
  },
)

export type AnnouncementDetail = Static<typeof AnnouncementDetailSchema>

export const ArrTypeSchema = Type.Union([Type.Literal('radarr'), Type.Literal('sonarr')], {
  ref: 'ArrType',
  description: 'Type of Arr instance',
})

export type ArrType = Static<typeof ArrTypeSchema>

export const CustomFormatRefSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Custom format ID' }),
    name: Type.String({ description: 'Custom format name' }),
  },
  { ref: 'CustomFormatRef' },
)

export type CustomFormatRef = Static<typeof CustomFormatRefSchema>

export const ScoreBreakdownItemSchema = Type.Object(
  {
    name: Type.String({ description: 'Custom format name' }),
    score: Type.Integer({ description: 'Score assigned by the quality profile' }),
  },
  { ref: 'ScoreBreakdownItem' },
)

export type ScoreBreakdownItem = Static<typeof ScoreBreakdownItemSchema>

export const ArrInstanceSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Instance ID' }),
    name: Type.String({ description: 'Display name' }),
    type: Type.Union([Type.Literal('radarr'), Type.Literal('sonarr')], {
      description: 'Type of Arr instance',
    }),
    url: Type.String({ description: "Instance URL used by Profilarr's backend for API calls" }),
    external_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
          examples: ['https://radarr.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([Type.String({ description: 'JSON array of tags' }), Type.Null()]),
    ),
    enabled: Type.Integer({ description: 'Whether the instance is active (0 or 1)' }),
    library_refresh_interval: Type.Integer({
      description: 'Library cache refresh interval in minutes (0 = manual)',
    }),
    library_last_refreshed_at: Type.Optional(
      Type.Union([Type.String({ description: 'Last library refresh timestamp' }), Type.Null()]),
    ),
    detected_version: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
          examples: ['5.0.0.2569'],
        }),
        Type.Null(),
      ]),
    ),
    detected_api: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
          examples: ['v5'],
        }),
        Type.Null(),
      ]),
    ),
    detected_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'When the last successful version probe ran' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({ description: 'Creation timestamp' }),
    updated_at: Type.String({ description: 'Last update timestamp' }),
  },
  { ref: 'ArrInstance' },
)

export type ArrInstance = Static<typeof ArrInstanceSchema>

export const DatabaseInstanceSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Database instance ID' }),
    uuid: Type.String({ format: 'uuid', description: 'Unique identifier' }),
    name: Type.String({ description: 'Display name' }),
    repository_url: Type.String({ description: 'GitHub repository URL' }),
    sync_strategy: Type.Integer({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
    auto_pull: Type.Integer({ description: 'Whether to automatically pull updates (0 or 1)' }),
    enabled: Type.Integer({ description: 'Whether the database is active (0 or 1)' }),
    is_private: Type.Integer({ description: 'Whether the repository is private (0 or 1)' }),
    local_ops_enabled: Type.Integer({
      description: 'Whether local ops editing is enabled (0 or 1)',
    }),
    git_user_name: Type.Optional(
      Type.Union([Type.String({ description: 'Git user name for commits' }), Type.Null()]),
    ),
    git_user_email: Type.Optional(
      Type.Union([Type.String({ description: 'Git user email for commits' }), Type.Null()]),
    ),
    conflict_strategy: Type.Union(
      [Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')],
      { description: 'How to handle conflicts between local tweaks and upstream updates' },
    ),
    last_synced_at: Type.Optional(
      Type.Union([Type.String({ description: 'Last successful sync timestamp' }), Type.Null()]),
    ),
    created_at: Type.String({ description: 'Creation timestamp' }),
    updated_at: Type.String({ description: 'Last update timestamp' }),
    hasPat: Type.Boolean({ description: 'Whether a personal access token is configured' }),
  },
  { ref: 'DatabaseInstance' },
)

export type DatabaseInstance = Static<typeof DatabaseInstanceSchema>

export const CreateDatabaseInputSchema = Type.Object(
  {
    name: Type.String({ description: 'Display name (must be unique)' }),
    repository_url: Type.String({ description: 'GitHub repository URL' }),
    branch: Type.Optional(
      Type.String({ description: "Git branch to clone (defaults to remote's default branch)" }),
    ),
    personal_access_token: Type.Optional(
      Type.String({ description: 'GitHub PAT for private repos and push access' }),
    ),
    git_user_name: Type.Optional(
      Type.String({ description: 'Required when personal_access_token is set' }),
    ),
    git_user_email: Type.Optional(
      Type.String({ description: 'Required when personal_access_token is set' }),
    ),
    sync_strategy: Type.Optional(
      Type.Integer({ description: 'Auto-sync interval in minutes (0 = manual only)', default: 0 }),
    ),
    auto_pull: Type.Optional(
      Type.Boolean({ description: 'Whether to automatically pull updates', default: false }),
    ),
    local_ops_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
        default: false,
      }),
    ),
    conflict_strategy: Type.Optional(
      Type.Union([Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')], {
        description:
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        default: 'override',
      }),
    ),
  },
  { ref: 'CreateDatabaseInput' },
)

export type CreateDatabaseInput = Static<typeof CreateDatabaseInputSchema>

export const UpdateDatabaseInputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Display name (must be unique)' })),
    personal_access_token: Type.Optional(
      Type.String({ description: 'GitHub PAT for private repos and push access' }),
    ),
    git_user_name: Type.Optional(
      Type.String({ description: 'Required when personal_access_token is set' }),
    ),
    git_user_email: Type.Optional(
      Type.String({ description: 'Required when personal_access_token is set' }),
    ),
    sync_strategy: Type.Optional(
      Type.Integer({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
    ),
    auto_pull: Type.Optional(
      Type.Boolean({ description: 'Whether to automatically pull updates' }),
    ),
    local_ops_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
      }),
    ),
    conflict_strategy: Type.Optional(
      Type.Union([Type.Literal('override'), Type.Literal('align'), Type.Literal('ask')], {
        description:
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      }),
    ),
  },
  {
    ref: 'UpdateDatabaseInput',
    description: 'All fields are optional. Unknown fields are silently ignored.',
  },
)

export type UpdateDatabaseInput = Static<typeof UpdateDatabaseInputSchema>

export const SyncTriggerResponseSchema = Type.Object(
  { jobId: Type.Integer({ description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}' }) },
  { ref: 'SyncTriggerResponse' },
)

export type SyncTriggerResponse = Static<typeof SyncTriggerResponseSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('running'),
    Type.Literal('success'),
    Type.Literal('failed'),
    Type.Literal('cancelled'),
  ],
  { ref: 'JobStatus', description: 'Current state of the job in the queue' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobSourceSchema = Type.Union(
  [Type.Literal('manual'), Type.Literal('schedule'), Type.Literal('system')],
  { ref: 'JobSource', description: 'How the job was triggered' },
)

export type JobSource = Static<typeof JobSourceSchema>

export const JobRunResultSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('success'),
        Type.Literal('failure'),
        Type.Literal('skipped'),
        Type.Literal('cancelled'),
      ],
      { description: 'Outcome of the job execution' },
    ),
    output: Type.Union([
      Type.String({ description: 'Human-readable output from the handler' }),
      Type.Null(),
    ]),
    error: Type.Union([
      Type.String({ description: 'Error message if the job failed' }),
      Type.Null(),
    ]),
    durationMs: Type.Integer({ description: 'Execution time in milliseconds' }),
  },
  { ref: 'JobRunResult' },
)

export type JobRunResult = Static<typeof JobRunResultSchema>

export const JobResponseSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Job queue ID' }),
    jobType: Type.String({ description: 'Job type identifier (e.g. backup.create, arr.sync)' }),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('running'),
        Type.Literal('success'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
      ],
      { description: 'Current state of the job in the queue' },
    ),
    source: Type.Union([Type.Literal('manual'), Type.Literal('schedule'), Type.Literal('system')], {
      description: 'How the job was triggered',
    }),
    createdAt: Type.String({ description: 'When the job was enqueued' }),
    startedAt: Type.Union([
      Type.String({ description: 'When execution started (null if still queued)' }),
      Type.Null(),
    ]),
    finishedAt: Type.Union([
      Type.String({ description: 'When execution finished (null if not yet complete)' }),
      Type.Null(),
    ]),
    result: Type.Union(
      [
        Type.Object({
          status: Type.Union(
            [
              Type.Literal('success'),
              Type.Literal('failure'),
              Type.Literal('skipped'),
              Type.Literal('cancelled'),
            ],
            { description: 'Outcome of the job execution' },
          ),
          output: Type.Union([
            Type.String({ description: 'Human-readable output from the handler' }),
            Type.Null(),
          ]),
          error: Type.Union([
            Type.String({ description: 'Error message if the job failed' }),
            Type.Null(),
          ]),
          durationMs: Type.Integer({ description: 'Execution time in milliseconds' }),
        }),
        Type.Null(),
      ],
      { description: 'Latest run result, or null if the job has not executed yet' },
    ),
  },
  { ref: 'JobResponse' },
)

export type JobResponse = Static<typeof JobResponseSchema>

export const BackupFileSchema = Type.Object(
  {
    filename: Type.String({
      description: 'Backup archive filename',
      examples: ['backup-2026-03-15-100005.tar.gz'],
    }),
    created: Type.String({
      format: 'date-time',
      description: 'File modification time (when the backup was created)',
    }),
    size: Type.Integer({ description: 'File size in bytes' }),
    sizeFormatted: Type.String({ description: 'Human-readable file size', examples: ['12.34 MB'] }),
  },
  { ref: 'BackupFile' },
)

export type BackupFile = Static<typeof BackupFileSchema>

export const BackupCreateResponseSchema = Type.Object(
  {
    jobId: Type.Integer({ description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.' }),
  },
  { ref: 'BackupCreateResponse' },
)

export type BackupCreateResponse = Static<typeof BackupCreateResponseSchema>

export const BackupUploadResponseSchema = Type.Object(
  {
    filename: Type.String({ description: 'Stored filename (may differ from upload name)' }),
    size: Type.Integer({ description: 'File size in bytes' }),
    sizeFormatted: Type.String({ description: 'Human-readable file size' }),
  },
  { ref: 'BackupUploadResponse' },
)

export type BackupUploadResponse = Static<typeof BackupUploadResponseSchema>

export const BackupSettingsSchema = Type.Object(
  {
    schedule: Type.Union(
      [
        Type.Literal('hourly'),
        Type.Literal('daily'),
        Type.Literal('weekly'),
        Type.Literal('monthly'),
      ],
      { description: 'How often automatic backups run' },
    ),
    retentionDays: Type.Integer({
      minimum: 1,
      maximum: 365,
      description: 'Days to keep backups before cleanup deletes them',
    }),
    enabled: Type.Boolean({ description: 'Whether automatic backups are enabled' }),
    includeDatabase: Type.Boolean({ description: 'Whether to include the database in backups' }),
    compressionEnabled: Type.Boolean({ description: 'Whether backup compression is enabled' }),
  },
  { ref: 'BackupSettings' },
)

export type BackupSettings = Static<typeof BackupSettingsSchema>

export const BackupSettingsUpdateSchema = Type.Object(
  {
    schedule: Type.Optional(
      Type.Union([
        Type.Literal('hourly'),
        Type.Literal('daily'),
        Type.Literal('weekly'),
        Type.Literal('monthly'),
      ]),
    ),
    retentionDays: Type.Optional(Type.Integer({ minimum: 1, maximum: 365 })),
    enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'BackupSettingsUpdate',
    description: 'All fields are optional. Only provided fields are updated.',
  },
)

export type BackupSettingsUpdate = Static<typeof BackupSettingsUpdateSchema>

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
