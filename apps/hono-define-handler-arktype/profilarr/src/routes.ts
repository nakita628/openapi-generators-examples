import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const HealthStatusSchema = type("'healthy' | 'degraded' | 'unhealthy'").describe(
  'Overall health status',
)

export type HealthStatus = typeof HealthStatusSchema.infer

export const ErrorResponseSchema = type({ error: type('string').describe('Error message') })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const HealthCheckResponseSchema = type({
  status: type("'healthy' | 'degraded' | 'unhealthy'").describe('Overall health status'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Current server time'),
})

export type HealthCheckResponse = typeof HealthCheckResponseSchema.infer

export const StatusResponseSchema = type({
  version: type('string').describe('Application version'),
  uptime: type('number.integer').describe('Server uptime in seconds'),
  timezone: type('string').describe('Server timezone (IANA, e.g. "America/New_York")'),
  databases: type(
    type({
      id: type('number.integer').describe('Database instance ID'),
      name: type('string').describe('Display name'),
      enabled: type('boolean').describe('Whether the database is active'),
      lastSyncedAt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Last successful sync check timestamp'),
      syncStrategy: type("'manual' | 'auto'").describe('Sync strategy'),
      counts: type({
        customFormats: type('number.integer').describe('Number of custom formats'),
        qualityProfiles: type('number.integer').describe('Number of quality profiles'),
        regularExpressions: type('number.integer').describe('Number of regular expressions'),
        delayProfiles: type('number.integer').describe('Number of delay profiles'),
      }),
    }),
  ).array(),
  arrs: type(
    type({
      id: type('number.integer').describe('Arr instance ID'),
      name: type('string').describe('Display name'),
      type: type("'radarr' | 'sonarr'").describe('Arr application type'),
      enabled: type('boolean').describe('Whether the instance is active'),
      sync: type({
        qualityProfiles: type({
          count: type('number.integer').describe('Number of synced quality profiles'),
          status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
          lastSyncedAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Last successful sync timestamp'),
        }),
        delayProfiles: type({
          configured: type('boolean').describe('Whether this sync section has been configured'),
          status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
          lastSyncedAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Last successful sync timestamp'),
        }),
        mediaManagement: type({
          configured: type('boolean').describe('Whether this sync section has been configured'),
          status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
          lastSyncedAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Last successful sync timestamp'),
        }),
      }),
      drift: type(
        type({
          lastCheckedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When drift was last checked'),
          drifted: type('boolean').describe('Whether any section has drifted'),
          details: type({
            qualityProfiles: type('number.integer').describe('Number of drifted quality profiles'),
            delayProfiles: type('number.integer').describe('Number of drifted delay profiles'),
            mediaManagement: type('number.integer').describe(
              'Number of drifted media management configs',
            ),
          }),
        }),
      )
        .or('null')
        .describe('Drift detection result (null until implemented)'),
    }),
  ).array(),
  jobs: type({
    active: type('number.integer').describe('Number of currently running jobs'),
    queued: type('number.integer').describe('Number of queued jobs'),
    nextRunAt: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Earliest scheduled job run time'),
  }),
  backups: type({
    enabled: type('boolean').describe('Whether automatic backups are enabled'),
    lastBackupAt: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Timestamp of last backup'),
  }),
  announcements: type({
    unread: type('number.integer').describe(
      "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
    ),
  }),
})

export type StatusResponse = typeof StatusResponseSchema.infer

export const StatusDatabaseSchema = type({
  id: type('number.integer').describe('Database instance ID'),
  name: type('string').describe('Display name'),
  enabled: type('boolean').describe('Whether the database is active'),
  lastSyncedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last successful sync check timestamp'),
  syncStrategy: type("'manual' | 'auto'").describe('Sync strategy'),
  counts: type({
    customFormats: type('number.integer').describe('Number of custom formats'),
    qualityProfiles: type('number.integer').describe('Number of quality profiles'),
    regularExpressions: type('number.integer').describe('Number of regular expressions'),
    delayProfiles: type('number.integer').describe('Number of delay profiles'),
  }),
})

export type StatusDatabase = typeof StatusDatabaseSchema.infer

export const StatusDatabaseCountsSchema = type({
  customFormats: type('number.integer').describe('Number of custom formats'),
  qualityProfiles: type('number.integer').describe('Number of quality profiles'),
  regularExpressions: type('number.integer').describe('Number of regular expressions'),
  delayProfiles: type('number.integer').describe('Number of delay profiles'),
})

export type StatusDatabaseCounts = typeof StatusDatabaseCountsSchema.infer

export const StatusArrSchema = type({
  id: type('number.integer').describe('Arr instance ID'),
  name: type('string').describe('Display name'),
  type: type("'radarr' | 'sonarr'").describe('Arr application type'),
  enabled: type('boolean').describe('Whether the instance is active'),
  sync: type({
    qualityProfiles: type({
      count: type('number.integer').describe('Number of synced quality profiles'),
      status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
      lastSyncedAt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Last successful sync timestamp'),
    }),
    delayProfiles: type({
      configured: type('boolean').describe('Whether this sync section has been configured'),
      status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
      lastSyncedAt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Last successful sync timestamp'),
    }),
    mediaManagement: type({
      configured: type('boolean').describe('Whether this sync section has been configured'),
      status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
      lastSyncedAt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Last successful sync timestamp'),
    }),
  }),
  drift: type(
    type({
      lastCheckedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When drift was last checked'),
      drifted: type('boolean').describe('Whether any section has drifted'),
      details: type({
        qualityProfiles: type('number.integer').describe('Number of drifted quality profiles'),
        delayProfiles: type('number.integer').describe('Number of drifted delay profiles'),
        mediaManagement: type('number.integer').describe(
          'Number of drifted media management configs',
        ),
      }),
    }),
  )
    .or('null')
    .describe('Drift detection result (null until implemented)'),
})

export type StatusArr = typeof StatusArrSchema.infer

export const StatusArrSyncSchema = type({
  qualityProfiles: type({
    count: type('number.integer').describe('Number of synced quality profiles'),
    status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
    lastSyncedAt: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Last successful sync timestamp'),
  }),
  delayProfiles: type({
    configured: type('boolean').describe('Whether this sync section has been configured'),
    status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
    lastSyncedAt: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Last successful sync timestamp'),
  }),
  mediaManagement: type({
    configured: type('boolean').describe('Whether this sync section has been configured'),
    status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
    lastSyncedAt: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Last successful sync timestamp'),
  }),
})

export type StatusArrSync = typeof StatusArrSyncSchema.infer

export const StatusArrSyncQualityProfilesSchema = type({
  count: type('number.integer').describe('Number of synced quality profiles'),
  status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
  lastSyncedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last successful sync timestamp'),
})

export type StatusArrSyncQualityProfiles = typeof StatusArrSyncQualityProfilesSchema.infer

export const StatusArrSyncSectionSchema = type({
  configured: type('boolean').describe('Whether this sync section has been configured'),
  status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
  lastSyncedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last successful sync timestamp'),
})

export type StatusArrSyncSection = typeof StatusArrSyncSectionSchema.infer

export const StatusArrDriftSchema = type({
  lastCheckedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When drift was last checked'),
  drifted: type('boolean').describe('Whether any section has drifted'),
  details: type({
    qualityProfiles: type('number.integer').describe('Number of drifted quality profiles'),
    delayProfiles: type('number.integer').describe('Number of drifted delay profiles'),
    mediaManagement: type('number.integer').describe('Number of drifted media management configs'),
  }),
})

export type StatusArrDrift = typeof StatusArrDriftSchema.infer

export const StatusJobsSchema = type({
  active: type('number.integer').describe('Number of currently running jobs'),
  queued: type('number.integer').describe('Number of queued jobs'),
  nextRunAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Earliest scheduled job run time'),
})

export type StatusJobs = typeof StatusJobsSchema.infer

export const StatusBackupsSchema = type({
  enabled: type('boolean').describe('Whether automatic backups are enabled'),
  lastBackupAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp of last backup'),
})

export type StatusBackups = typeof StatusBackupsSchema.infer

export const StatusAnnouncementsSchema = type({
  unread: type('number.integer').describe(
    "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
  ),
})

export type StatusAnnouncements = typeof StatusAnnouncementsSchema.infer

export const AnnouncementSeveritySchema = type("'info' | 'warning' | 'critical'").describe(
  'Severity level. `critical` is reserved for genuine break-glass messages.',
)

export type AnnouncementSeverity = typeof AnnouncementSeveritySchema.infer

export const AnnouncementSummarySchema = type({
  id: type('string').describe('ULID, immutable once published.'),
  title: 'string',
  severity: type("'info' | 'warning' | 'critical'").describe(
    'Severity level. `critical` is reserved for genuine break-glass messages.',
  ),
  publishedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO-8601 UTC. Drives sort order.'),
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Null = no expiry.'),
  minVersion: type('string | null').describe(
    'Minimum running version for this announcement to apply.',
  ),
  maxVersion: type('string | null').describe(
    'Maximum running version for this announcement to apply.',
  ),
  link: type('string.url | null').describe('Optional external "Read more" URL.'),
  readAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the announcement was opened in the app. Null = unread.'),
}).describe('Announcement without body. Returned by the list endpoint.')

export type AnnouncementSummary = typeof AnnouncementSummarySchema.infer

export const AnnouncementDetailSchema = type({
  id: 'string',
  title: 'string',
  severity: type("'info' | 'warning' | 'critical'").describe(
    'Severity level. `critical` is reserved for genuine break-glass messages.',
  ),
  publishedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  minVersion: 'string | null',
  maxVersion: 'string | null',
  link: 'string.url | null',
  readAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  body: type('string | null').describe(
    'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
  ),
}).describe('Announcement with the full markdown body. Returned by the detail endpoint.')

export type AnnouncementDetail = typeof AnnouncementDetailSchema.infer

export const ArrTypeSchema = type("'radarr' | 'sonarr'").describe('Type of Arr instance')

export type ArrType = typeof ArrTypeSchema.infer

export const CustomFormatRefSchema = type({
  id: type('number.integer').describe('Custom format ID'),
  name: type('string').describe('Custom format name'),
})

export type CustomFormatRef = typeof CustomFormatRefSchema.infer

export const ScoreBreakdownItemSchema = type({
  name: type('string').describe('Custom format name'),
  score: type('number.integer').describe('Score assigned by the quality profile'),
})

export type ScoreBreakdownItem = typeof ScoreBreakdownItemSchema.infer

export const ArrInstanceSchema = type({
  id: type('number.integer').describe('Instance ID'),
  name: type('string').describe('Display name'),
  type: type("'radarr' | 'sonarr'").describe('Type of Arr instance'),
  url: type('string').describe("Instance URL used by Profilarr's backend for API calls"),
  'external_url?': type('string | null').describe(
    'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
  ),
  'tags?': type('string | null').describe('JSON array of tags'),
  enabled: type('number.integer').describe('Whether the instance is active (0 or 1)'),
  library_refresh_interval: type('number.integer').describe(
    'Library cache refresh interval in minutes (0 = manual)',
  ),
  'library_last_refreshed_at?': type('string | null').describe('Last library refresh timestamp'),
  'detected_version?': type('string | null').describe(
    'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
  ),
  'detected_api?': type('string | null').describe(
    "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
  ),
  'detected_at?': type('string | null').describe('When the last successful version probe ran'),
  created_at: type('string').describe('Creation timestamp'),
  updated_at: type('string').describe('Last update timestamp'),
})

export type ArrInstance = typeof ArrInstanceSchema.infer

export const DatabaseInstanceSchema = type({
  id: type('number.integer').describe('Database instance ID'),
  uuid: type('string.uuid').describe('Unique identifier'),
  name: type('string').describe('Display name'),
  repository_url: type('string').describe('GitHub repository URL'),
  sync_strategy: type('number.integer').describe('Auto-sync interval in minutes (0 = manual only)'),
  auto_pull: type('number.integer').describe('Whether to automatically pull updates (0 or 1)'),
  enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
  is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
  local_ops_enabled: type('number.integer').describe(
    'Whether local ops editing is enabled (0 or 1)',
  ),
  'git_user_name?': type('string | null').describe('Git user name for commits'),
  'git_user_email?': type('string | null').describe('Git user email for commits'),
  conflict_strategy: type("'override' | 'align' | 'ask'").describe(
    'How to handle conflicts between local tweaks and upstream updates',
  ),
  'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
  created_at: type('string').describe('Creation timestamp'),
  updated_at: type('string').describe('Last update timestamp'),
  hasPat: type('boolean').describe('Whether a personal access token is configured'),
})

export type DatabaseInstance = typeof DatabaseInstanceSchema.infer

export const CreateDatabaseInputSchema = type({
  name: type('string').describe('Display name (must be unique)'),
  repository_url: type('string').describe('GitHub repository URL'),
  'branch?': type('string').describe("Git branch to clone (defaults to remote's default branch)"),
  'personal_access_token?': type('string').describe('GitHub PAT for private repos and push access'),
  'git_user_name?': type('string').describe('Required when personal_access_token is set'),
  'git_user_email?': type('string').describe('Required when personal_access_token is set'),
  'sync_strategy?': type('number.integer').describe(
    'Auto-sync interval in minutes (0 = manual only)',
  ),
  'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
  'local_ops_enabled?': type('boolean').describe(
    'Force writes to local user ops even with a PAT (requires personal_access_token)',
  ),
  'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
    'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
  ),
})

export type CreateDatabaseInput = typeof CreateDatabaseInputSchema.infer

export const UpdateDatabaseInputSchema = type({
  'name?': type('string').describe('Display name (must be unique)'),
  'personal_access_token?': type('string').describe('GitHub PAT for private repos and push access'),
  'git_user_name?': type('string').describe('Required when personal_access_token is set'),
  'git_user_email?': type('string').describe('Required when personal_access_token is set'),
  'sync_strategy?': type('number.integer').describe(
    'Auto-sync interval in minutes (0 = manual only)',
  ),
  'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
  'local_ops_enabled?': type('boolean').describe(
    'Force writes to local user ops even with a PAT (requires personal_access_token)',
  ),
  'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
    'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
  ),
}).describe('All fields are optional. Unknown fields are silently ignored.')

export type UpdateDatabaseInput = typeof UpdateDatabaseInputSchema.infer

export const SyncTriggerResponseSchema = type({
  jobId: type('number.integer').describe('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
})

export type SyncTriggerResponse = typeof SyncTriggerResponseSchema.infer

export const JobStatusSchema = type(
  "'queued' | 'running' | 'success' | 'failed' | 'cancelled'",
).describe('Current state of the job in the queue')

export type JobStatus = typeof JobStatusSchema.infer

export const JobSourceSchema = type("'manual' | 'schedule' | 'system'").describe(
  'How the job was triggered',
)

export type JobSource = typeof JobSourceSchema.infer

export const JobRunResultSchema = type({
  status: type("'success' | 'failure' | 'skipped' | 'cancelled'").describe(
    'Outcome of the job execution',
  ),
  output: type('string | null').describe('Human-readable output from the handler'),
  error: type('string | null').describe('Error message if the job failed'),
  durationMs: type('number.integer').describe('Execution time in milliseconds'),
})

export type JobRunResult = typeof JobRunResultSchema.infer

export const JobResponseSchema = type({
  id: type('number.integer').describe('Job queue ID'),
  jobType: type('string').describe('Job type identifier (e.g. backup.create, arr.sync)'),
  status: type("'queued' | 'running' | 'success' | 'failed' | 'cancelled'").describe(
    'Current state of the job in the queue',
  ),
  source: type("'manual' | 'schedule' | 'system'").describe('How the job was triggered'),
  createdAt: type('string').describe('When the job was enqueued'),
  startedAt: type('string | null').describe('When execution started (null if still queued)'),
  finishedAt: type('string | null').describe('When execution finished (null if not yet complete)'),
  result: type(
    type({
      status: type("'success' | 'failure' | 'skipped' | 'cancelled'").describe(
        'Outcome of the job execution',
      ),
      output: type('string | null').describe('Human-readable output from the handler'),
      error: type('string | null').describe('Error message if the job failed'),
      durationMs: type('number.integer').describe('Execution time in milliseconds'),
    }),
  )
    .or('null')
    .describe('Latest run result, or null if the job has not executed yet'),
})

export type JobResponse = typeof JobResponseSchema.infer

export const BackupFileSchema = type({
  filename: type('string').describe('Backup archive filename'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('File modification time (when the backup was created)'),
  size: type('number.integer').describe('File size in bytes'),
  sizeFormatted: type('string').describe('Human-readable file size'),
})

export type BackupFile = typeof BackupFileSchema.infer

export const BackupCreateResponseSchema = type({
  jobId: type('number.integer').describe('Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.'),
})

export type BackupCreateResponse = typeof BackupCreateResponseSchema.infer

export const BackupUploadResponseSchema = type({
  filename: type('string').describe('Stored filename (may differ from upload name)'),
  size: type('number.integer').describe('File size in bytes'),
  sizeFormatted: type('string').describe('Human-readable file size'),
})

export type BackupUploadResponse = typeof BackupUploadResponseSchema.infer

export const BackupSettingsSchema = type({
  schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
    'How often automatic backups run',
  ),
  retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
    'Days to keep backups before cleanup deletes them',
  ),
  enabled: type('boolean').describe('Whether automatic backups are enabled'),
  includeDatabase: type('boolean').describe('Whether to include the database in backups'),
  compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
})

export type BackupSettings = typeof BackupSettingsSchema.infer

export const BackupSettingsUpdateSchema = type({
  'schedule?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
  'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
  'enabled?': 'boolean',
}).describe('All fields are optional. Only provided fields are updated.')

export type BackupSettingsUpdate = typeof BackupSettingsUpdateSchema.infer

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
  response: {
    '~standard': type(
      type({
        id: type('number.integer').describe('Instance ID'),
        name: type('string').describe('Display name'),
        type: type("'radarr' | 'sonarr'").describe('Type of Arr instance'),
        url: type('string').describe("Instance URL used by Profilarr's backend for API calls"),
        'external_url?': type('string | null').describe(
          'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
        ),
        'tags?': type('string | null').describe('JSON array of tags'),
        enabled: type('number.integer').describe('Whether the instance is active (0 or 1)'),
        library_refresh_interval: type('number.integer').describe(
          'Library cache refresh interval in minutes (0 = manual)',
        ),
        'library_last_refreshed_at?': type('string | null').describe(
          'Last library refresh timestamp',
        ),
        'detected_version?': type('string | null').describe(
          'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
        ),
        'detected_api?': type('string | null').describe(
          "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
        ),
        'detected_at?': type('string | null').describe(
          'When the last successful version probe ran',
        ),
        created_at: type('string').describe('Creation timestamp'),
        updated_at: type('string').describe('Last update timestamp'),
      }),
    ).array()['~standard'],
  },
})

export const getDatabasesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        id: type('number.integer').describe('Database instance ID'),
        uuid: type('string.uuid').describe('Unique identifier'),
        name: type('string').describe('Display name'),
        repository_url: type('string').describe('GitHub repository URL'),
        sync_strategy: type('number.integer').describe(
          'Auto-sync interval in minutes (0 = manual only)',
        ),
        auto_pull: type('number.integer').describe(
          'Whether to automatically pull updates (0 or 1)',
        ),
        enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
        is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
        local_ops_enabled: type('number.integer').describe(
          'Whether local ops editing is enabled (0 or 1)',
        ),
        'git_user_name?': type('string | null').describe('Git user name for commits'),
        'git_user_email?': type('string | null').describe('Git user email for commits'),
        conflict_strategy: type("'override' | 'align' | 'ask'").describe(
          'How to handle conflicts between local tweaks and upstream updates',
        ),
        'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
        created_at: type('string').describe('Creation timestamp'),
        updated_at: type('string').describe('Last update timestamp'),
        hasPat: type('boolean').describe('Whether a personal access token is configured'),
      }),
    ).array()['~standard'],
  },
})

export const postDatabasesHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('Display name (must be unique)'),
      repository_url: type('string').describe('GitHub repository URL'),
      'branch?': type('string').describe(
        "Git branch to clone (defaults to remote's default branch)",
      ),
      'personal_access_token?': type('string').describe(
        'GitHub PAT for private repos and push access',
      ),
      'git_user_name?': type('string').describe('Required when personal_access_token is set'),
      'git_user_email?': type('string').describe('Required when personal_access_token is set'),
      'sync_strategy?': type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
      'local_ops_enabled?': type('boolean').describe(
        'Force writes to local user ops even with a PAT (requires personal_access_token)',
      ),
      'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('number.integer').describe('Database instance ID'),
      uuid: type('string.uuid').describe('Unique identifier'),
      name: type('string').describe('Display name'),
      repository_url: type('string').describe('GitHub repository URL'),
      sync_strategy: type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      auto_pull: type('number.integer').describe('Whether to automatically pull updates (0 or 1)'),
      enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
      is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
      local_ops_enabled: type('number.integer').describe(
        'Whether local ops editing is enabled (0 or 1)',
      ),
      'git_user_name?': type('string | null').describe('Git user name for commits'),
      'git_user_email?': type('string | null').describe('Git user email for commits'),
      conflict_strategy: type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts between local tweaks and upstream updates',
      ),
      'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
      created_at: type('string').describe('Creation timestamp'),
      updated_at: type('string').describe('Last update timestamp'),
      hasPat: type('boolean').describe('Whether a personal access token is configured'),
    })['~standard'],
  },
})

export const getDatabasesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('number.integer').describe('Database instance ID'),
      uuid: type('string.uuid').describe('Unique identifier'),
      name: type('string').describe('Display name'),
      repository_url: type('string').describe('GitHub repository URL'),
      sync_strategy: type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      auto_pull: type('number.integer').describe('Whether to automatically pull updates (0 or 1)'),
      enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
      is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
      local_ops_enabled: type('number.integer').describe(
        'Whether local ops editing is enabled (0 or 1)',
      ),
      'git_user_name?': type('string | null').describe('Git user name for commits'),
      'git_user_email?': type('string | null').describe('Git user email for commits'),
      conflict_strategy: type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts between local tweaks and upstream updates',
      ),
      'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
      created_at: type('string').describe('Creation timestamp'),
      updated_at: type('string').describe('Last update timestamp'),
      hasPat: type('boolean').describe('Whether a personal access token is configured'),
    })['~standard'],
  },
})

export const deleteDatabasesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDatabasesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('Display name (must be unique)'),
      'personal_access_token?': type('string').describe(
        'GitHub PAT for private repos and push access',
      ),
      'git_user_name?': type('string').describe('Required when personal_access_token is set'),
      'git_user_email?': type('string').describe('Required when personal_access_token is set'),
      'sync_strategy?': type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      'auto_pull?': type('boolean').describe('Whether to automatically pull updates'),
      'local_ops_enabled?': type('boolean').describe(
        'Force writes to local user ops even with a PAT (requires personal_access_token)',
      ),
      'conflict_strategy?': type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      ),
    }).describe('All fields are optional. Unknown fields are silently ignored.')['~standard'],
  },
  response: {
    '~standard': type({
      id: type('number.integer').describe('Database instance ID'),
      uuid: type('string.uuid').describe('Unique identifier'),
      name: type('string').describe('Display name'),
      repository_url: type('string').describe('GitHub repository URL'),
      sync_strategy: type('number.integer').describe(
        'Auto-sync interval in minutes (0 = manual only)',
      ),
      auto_pull: type('number.integer').describe('Whether to automatically pull updates (0 or 1)'),
      enabled: type('number.integer').describe('Whether the database is active (0 or 1)'),
      is_private: type('number.integer').describe('Whether the repository is private (0 or 1)'),
      local_ops_enabled: type('number.integer').describe(
        'Whether local ops editing is enabled (0 or 1)',
      ),
      'git_user_name?': type('string | null').describe('Git user name for commits'),
      'git_user_email?': type('string | null').describe('Git user email for commits'),
      conflict_strategy: type("'override' | 'align' | 'ask'").describe(
        'How to handle conflicts between local tweaks and upstream updates',
      ),
      'last_synced_at?': type('string | null').describe('Last successful sync timestamp'),
      created_at: type('string').describe('Creation timestamp'),
      updated_at: type('string').describe('Last update timestamp'),
      hasPat: type('boolean').describe('Whether a personal access token is configured'),
    })['~standard'],
  },
})

export const postDatabasesIdSyncHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      jobId: type('number.integer').describe('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
    })['~standard'],
  },
})

export const getHealthHandler = defineHandler({
  response: {
    '~standard': type({
      status: type("'healthy' | 'degraded' | 'unhealthy'").describe('Overall health status'),
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Current server time'),
    })['~standard'],
  },
})

export const getStatusHandler = defineHandler({
  response: {
    '~standard': type({
      version: type('string').describe('Application version'),
      uptime: type('number.integer').describe('Server uptime in seconds'),
      timezone: type('string').describe('Server timezone (IANA, e.g. "America/New_York")'),
      databases: type(
        type({
          id: type('number.integer').describe('Database instance ID'),
          name: type('string').describe('Display name'),
          enabled: type('boolean').describe('Whether the database is active'),
          lastSyncedAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Last successful sync check timestamp'),
          syncStrategy: type("'manual' | 'auto'").describe('Sync strategy'),
          counts: type({
            customFormats: type('number.integer').describe('Number of custom formats'),
            qualityProfiles: type('number.integer').describe('Number of quality profiles'),
            regularExpressions: type('number.integer').describe('Number of regular expressions'),
            delayProfiles: type('number.integer').describe('Number of delay profiles'),
          }),
        }),
      ).array(),
      arrs: type(
        type({
          id: type('number.integer').describe('Arr instance ID'),
          name: type('string').describe('Display name'),
          type: type("'radarr' | 'sonarr'").describe('Arr application type'),
          enabled: type('boolean').describe('Whether the instance is active'),
          sync: type({
            qualityProfiles: type({
              count: type('number.integer').describe('Number of synced quality profiles'),
              status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
              lastSyncedAt: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('Last successful sync timestamp'),
            }),
            delayProfiles: type({
              configured: type('boolean').describe('Whether this sync section has been configured'),
              status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
              lastSyncedAt: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('Last successful sync timestamp'),
            }),
            mediaManagement: type({
              configured: type('boolean').describe('Whether this sync section has been configured'),
              status: type('string').describe('Sync status (idle, pending, in_progress, failed)'),
              lastSyncedAt: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('Last successful sync timestamp'),
            }),
          }),
          drift: type(
            type({
              lastCheckedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('When drift was last checked'),
              drifted: type('boolean').describe('Whether any section has drifted'),
              details: type({
                qualityProfiles: type('number.integer').describe(
                  'Number of drifted quality profiles',
                ),
                delayProfiles: type('number.integer').describe('Number of drifted delay profiles'),
                mediaManagement: type('number.integer').describe(
                  'Number of drifted media management configs',
                ),
              }),
            }),
          )
            .or('null')
            .describe('Drift detection result (null until implemented)'),
        }),
      ).array(),
      jobs: type({
        active: type('number.integer').describe('Number of currently running jobs'),
        queued: type('number.integer').describe('Number of queued jobs'),
        nextRunAt: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Earliest scheduled job run time'),
      }),
      backups: type({
        enabled: type('boolean').describe('Whether automatic backups are enabled'),
        lastBackupAt: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Timestamp of last backup'),
      }),
      announcements: type({
        unread: type('number.integer').describe(
          "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
        ),
      }),
    })['~standard'],
  },
})

export const getOpenapiJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getJobsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('number.integer').describe('Job queue ID'),
      jobType: type('string').describe('Job type identifier (e.g. backup.create, arr.sync)'),
      status: type("'queued' | 'running' | 'success' | 'failed' | 'cancelled'").describe(
        'Current state of the job in the queue',
      ),
      source: type("'manual' | 'schedule' | 'system'").describe('How the job was triggered'),
      createdAt: type('string').describe('When the job was enqueued'),
      startedAt: type('string | null').describe('When execution started (null if still queued)'),
      finishedAt: type('string | null').describe(
        'When execution finished (null if not yet complete)',
      ),
      result: type(
        type({
          status: type("'success' | 'failure' | 'skipped' | 'cancelled'").describe(
            'Outcome of the job execution',
          ),
          output: type('string | null').describe('Human-readable output from the handler'),
          error: type('string | null').describe('Error message if the job failed'),
          durationMs: type('number.integer').describe('Execution time in milliseconds'),
        }),
      )
        .or('null')
        .describe('Latest run result, or null if the job has not executed yet'),
    })['~standard'],
  },
})

export const getBackupsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        filename: type('string').describe('Backup archive filename'),
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('File modification time (when the backup was created)'),
        size: type('number.integer').describe('File size in bytes'),
        sizeFormatted: type('string').describe('Human-readable file size'),
      }),
    ).array()['~standard'],
  },
})

export const postBackupsHandler = defineHandler({
  response: {
    '~standard': type({
      jobId: type('number.integer').describe(
        'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
      ),
    })['~standard'],
  },
})

export const getBackupsFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const deleteBackupsFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
  response: { '~standard': type({ success: 'boolean' })['~standard'] },
})

export const postBackupsUploadHandler = defineHandler({
  form: {
    '~standard': type({ file: type('File').describe('The `.tar.gz` backup archive to upload') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      filename: type('string').describe('Stored filename (may differ from upload name)'),
      size: type('number.integer').describe('File size in bytes'),
      sizeFormatted: type('string').describe('Human-readable file size'),
    })['~standard'],
  },
})

export const getBackupsSettingsHandler = defineHandler({
  response: {
    '~standard': type({
      schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
        'How often automatic backups run',
      ),
      retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
        'Days to keep backups before cleanup deletes them',
      ),
      enabled: type('boolean').describe('Whether automatic backups are enabled'),
      includeDatabase: type('boolean').describe('Whether to include the database in backups'),
      compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
    })['~standard'],
  },
})

export const patchBackupsSettingsHandler = defineHandler({
  json: {
    '~standard': type({
      'schedule?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
      'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
      'enabled?': 'boolean',
    }).describe('All fields are optional. Only provided fields are updated.')['~standard'],
  },
  response: {
    '~standard': type({
      schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
        'How often automatic backups run',
      ),
      retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
        'Days to keep backups before cleanup deletes them',
      ),
      enabled: type('boolean').describe('Whether automatic backups are enabled'),
      includeDatabase: type('boolean').describe('Whether to include the database in backups'),
      compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
    })['~standard'],
  },
})

export const getAnnouncementsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        id: type('string').describe('ULID, immutable once published.'),
        title: 'string',
        severity: type("'info' | 'warning' | 'critical'").describe(
          'Severity level. `critical` is reserved for genuine break-glass messages.',
        ),
        publishedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO-8601 UTC. Drives sort order.'),
        expiresAt: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Null = no expiry.'),
        minVersion: type('string | null').describe(
          'Minimum running version for this announcement to apply.',
        ),
        maxVersion: type('string | null').describe(
          'Maximum running version for this announcement to apply.',
        ),
        link: type('string.url | null').describe('Optional external "Read more" URL.'),
        readAt: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the announcement was opened in the app. Null = unread.'),
      }).describe('Announcement without body. Returned by the list endpoint.'),
    ).array()['~standard'],
  },
})

export const getAnnouncementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      title: 'string',
      severity: type("'info' | 'warning' | 'critical'").describe(
        'Severity level. `critical` is reserved for genuine break-glass messages.',
      ),
      publishedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      expiresAt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      minVersion: 'string | null',
      maxVersion: 'string | null',
      link: 'string.url | null',
      readAt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      body: type('string | null').describe(
        'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
      ),
    }).describe('Announcement with the full markdown body. Returned by the detail endpoint.')[
      '~standard'
    ],
  },
})
