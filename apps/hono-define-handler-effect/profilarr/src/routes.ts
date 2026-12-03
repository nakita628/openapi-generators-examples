import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const HealthStatusSchema = Schema.Literals(['healthy', 'degraded', 'unhealthy']).annotate({
  description: 'Overall health status',
})

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['Unauthorized'],
  }),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const HealthCheckResponseSchema = Schema.Struct({
  status: Schema.Literals(['healthy', 'degraded', 'unhealthy']).annotate({
    description: 'Overall health status',
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Current server time' }),
})

export type HealthCheckResponse = Schema.Schema.Type<typeof HealthCheckResponseSchema>

export const StatusResponseSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Application version' }),
  uptime: Schema.Number.check(Schema.isInt()).annotate({ description: 'Server uptime in seconds' }),
  timezone: Schema.String.annotate({
    description: 'Server timezone (IANA, e.g. "America/New_York")',
  }),
  databases: Schema.Array(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
      name: Schema.String.annotate({ description: 'Display name' }),
      enabled: Schema.Boolean.annotate({ description: 'Whether the database is active' }),
      lastSyncedAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Last successful sync check timestamp' }),
      syncStrategy: Schema.Literals(['manual', 'auto']).annotate({ description: 'Sync strategy' }),
      counts: Schema.Struct({
        customFormats: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of custom formats',
        }),
        qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of quality profiles',
        }),
        regularExpressions: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of regular expressions',
        }),
        delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of delay profiles',
        }),
      }),
    }),
  ),
  arrs: Schema.Array(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Arr instance ID' }),
      name: Schema.String.annotate({ description: 'Display name' }),
      type: Schema.Literals(['radarr', 'sonarr']).annotate({ description: 'Arr application type' }),
      enabled: Schema.Boolean.annotate({ description: 'Whether the instance is active' }),
      sync: Schema.Struct({
        qualityProfiles: Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of synced quality profiles',
          }),
          status: Schema.String.annotate({
            description: 'Sync status (idle, pending, in_progress, failed)',
          }),
          lastSyncedAt: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'Last successful sync timestamp' }),
        }),
        delayProfiles: Schema.Struct({
          configured: Schema.Boolean.annotate({
            description: 'Whether this sync section has been configured',
          }),
          status: Schema.String.annotate({
            description: 'Sync status (idle, pending, in_progress, failed)',
          }),
          lastSyncedAt: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'Last successful sync timestamp' }),
        }),
        mediaManagement: Schema.Struct({
          configured: Schema.Boolean.annotate({
            description: 'Whether this sync section has been configured',
          }),
          status: Schema.String.annotate({
            description: 'Sync status (idle, pending, in_progress, failed)',
          }),
          lastSyncedAt: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'Last successful sync timestamp' }),
        }),
      }),
      drift: Schema.Union([
        Schema.Struct({
          lastCheckedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When drift was last checked' }),
          drifted: Schema.Boolean.annotate({ description: 'Whether any section has drifted' }),
          details: Schema.Struct({
            qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of drifted quality profiles',
            }),
            delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of drifted delay profiles',
            }),
            mediaManagement: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of drifted media management configs',
            }),
          }),
        }),
        Schema.Null,
      ]).annotate({ description: 'Drift detection result (null until implemented)' }),
    }),
  ),
  jobs: Schema.Struct({
    active: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of currently running jobs',
    }),
    queued: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of queued jobs' }),
    nextRunAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Earliest scheduled job run time' }),
  }),
  backups: Schema.Struct({
    enabled: Schema.Boolean.annotate({ description: 'Whether automatic backups are enabled' }),
    lastBackupAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp of last backup' }),
  }),
  announcements: Schema.Struct({
    unread: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
    }),
  }),
})

export type StatusResponse = Schema.Schema.Type<typeof StatusResponseSchema>

export const StatusDatabaseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
  name: Schema.String.annotate({ description: 'Display name' }),
  enabled: Schema.Boolean.annotate({ description: 'Whether the database is active' }),
  lastSyncedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last successful sync check timestamp' }),
  syncStrategy: Schema.Literals(['manual', 'auto']).annotate({ description: 'Sync strategy' }),
  counts: Schema.Struct({
    customFormats: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of custom formats',
    }),
    qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of quality profiles',
    }),
    regularExpressions: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of regular expressions',
    }),
    delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of delay profiles',
    }),
  }),
})

export type StatusDatabase = Schema.Schema.Type<typeof StatusDatabaseSchema>

export const StatusDatabaseCountsSchema = Schema.Struct({
  customFormats: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of custom formats',
  }),
  qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of quality profiles',
  }),
  regularExpressions: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of regular expressions',
  }),
  delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of delay profiles',
  }),
})

export type StatusDatabaseCounts = Schema.Schema.Type<typeof StatusDatabaseCountsSchema>

export const StatusArrSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Arr instance ID' }),
  name: Schema.String.annotate({ description: 'Display name' }),
  type: Schema.Literals(['radarr', 'sonarr']).annotate({ description: 'Arr application type' }),
  enabled: Schema.Boolean.annotate({ description: 'Whether the instance is active' }),
  sync: Schema.Struct({
    qualityProfiles: Schema.Struct({
      count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of synced quality profiles',
      }),
      status: Schema.String.annotate({
        description: 'Sync status (idle, pending, in_progress, failed)',
      }),
      lastSyncedAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Last successful sync timestamp' }),
    }),
    delayProfiles: Schema.Struct({
      configured: Schema.Boolean.annotate({
        description: 'Whether this sync section has been configured',
      }),
      status: Schema.String.annotate({
        description: 'Sync status (idle, pending, in_progress, failed)',
      }),
      lastSyncedAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Last successful sync timestamp' }),
    }),
    mediaManagement: Schema.Struct({
      configured: Schema.Boolean.annotate({
        description: 'Whether this sync section has been configured',
      }),
      status: Schema.String.annotate({
        description: 'Sync status (idle, pending, in_progress, failed)',
      }),
      lastSyncedAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Last successful sync timestamp' }),
    }),
  }),
  drift: Schema.Union([
    Schema.Struct({
      lastCheckedAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'When drift was last checked' }),
      drifted: Schema.Boolean.annotate({ description: 'Whether any section has drifted' }),
      details: Schema.Struct({
        qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of drifted quality profiles',
        }),
        delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of drifted delay profiles',
        }),
        mediaManagement: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of drifted media management configs',
        }),
      }),
    }),
    Schema.Null,
  ]).annotate({ description: 'Drift detection result (null until implemented)' }),
})

export type StatusArr = Schema.Schema.Type<typeof StatusArrSchema>

export const StatusArrSyncSchema = Schema.Struct({
  qualityProfiles: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of synced quality profiles',
    }),
    status: Schema.String.annotate({
      description: 'Sync status (idle, pending, in_progress, failed)',
    }),
    lastSyncedAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Last successful sync timestamp' }),
  }),
  delayProfiles: Schema.Struct({
    configured: Schema.Boolean.annotate({
      description: 'Whether this sync section has been configured',
    }),
    status: Schema.String.annotate({
      description: 'Sync status (idle, pending, in_progress, failed)',
    }),
    lastSyncedAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Last successful sync timestamp' }),
  }),
  mediaManagement: Schema.Struct({
    configured: Schema.Boolean.annotate({
      description: 'Whether this sync section has been configured',
    }),
    status: Schema.String.annotate({
      description: 'Sync status (idle, pending, in_progress, failed)',
    }),
    lastSyncedAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Last successful sync timestamp' }),
  }),
})

export type StatusArrSync = Schema.Schema.Type<typeof StatusArrSyncSchema>

export const StatusArrSyncQualityProfilesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of synced quality profiles',
  }),
  status: Schema.String.annotate({
    description: 'Sync status (idle, pending, in_progress, failed)',
  }),
  lastSyncedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last successful sync timestamp' }),
})

export type StatusArrSyncQualityProfiles = Schema.Schema.Type<
  typeof StatusArrSyncQualityProfilesSchema
>

export const StatusArrSyncSectionSchema = Schema.Struct({
  configured: Schema.Boolean.annotate({
    description: 'Whether this sync section has been configured',
  }),
  status: Schema.String.annotate({
    description: 'Sync status (idle, pending, in_progress, failed)',
  }),
  lastSyncedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last successful sync timestamp' }),
})

export type StatusArrSyncSection = Schema.Schema.Type<typeof StatusArrSyncSectionSchema>

export const StatusArrDriftSchema = Schema.Struct({
  lastCheckedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When drift was last checked' }),
  drifted: Schema.Boolean.annotate({ description: 'Whether any section has drifted' }),
  details: Schema.Struct({
    qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of drifted quality profiles',
    }),
    delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of drifted delay profiles',
    }),
    mediaManagement: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of drifted media management configs',
    }),
  }),
})

export type StatusArrDrift = Schema.Schema.Type<typeof StatusArrDriftSchema>

export const StatusJobsSchema = Schema.Struct({
  active: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of currently running jobs',
  }),
  queued: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of queued jobs' }),
  nextRunAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Earliest scheduled job run time' }),
})

export type StatusJobs = Schema.Schema.Type<typeof StatusJobsSchema>

export const StatusBackupsSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({ description: 'Whether automatic backups are enabled' }),
  lastBackupAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Timestamp of last backup' }),
})

export type StatusBackups = Schema.Schema.Type<typeof StatusBackupsSchema>

export const StatusAnnouncementsSchema = Schema.Struct({
  unread: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
  }),
})

export type StatusAnnouncements = Schema.Schema.Type<typeof StatusAnnouncementsSchema>

export const AnnouncementSeveritySchema = Schema.Literals(['info', 'warning', 'critical']).annotate(
  { description: 'Severity level. `critical` is reserved for genuine break-glass messages.' },
)

export type AnnouncementSeverity = Schema.Schema.Type<typeof AnnouncementSeveritySchema>

export const AnnouncementSummarySchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ULID, immutable once published.' }),
  title: Schema.String,
  severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
    description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
  }),
  publishedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'ISO-8601 UTC. Drives sort order.' }),
  expiresAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Null = no expiry.' }),
  minVersion: Schema.NullOr(Schema.String).annotate({
    description: 'Minimum running version for this announcement to apply.',
  }),
  maxVersion: Schema.NullOr(Schema.String).annotate({
    description: 'Maximum running version for this announcement to apply.',
  }),
  link: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ description: 'Optional external "Read more" URL.' }),
  readAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the announcement was opened in the app. Null = unread.' }),
}).annotate({ description: 'Announcement without body. Returned by the list endpoint.' })

export type AnnouncementSummary = Schema.Schema.Type<typeof AnnouncementSummarySchema>

export const AnnouncementDetailSchema = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
    description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
  }),
  publishedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  minVersion: Schema.NullOr(Schema.String),
  maxVersion: Schema.NullOr(Schema.String),
  link: Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  readAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  body: Schema.NullOr(Schema.String).annotate({
    description:
      'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
  }),
}).annotate({
  description: 'Announcement with the full markdown body. Returned by the detail endpoint.',
})

export type AnnouncementDetail = Schema.Schema.Type<typeof AnnouncementDetailSchema>

export const ArrTypeSchema = Schema.Literals(['radarr', 'sonarr']).annotate({
  description: 'Type of Arr instance',
})

export type ArrType = Schema.Schema.Type<typeof ArrTypeSchema>

export const CustomFormatRefSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Custom format ID' }),
  name: Schema.String.annotate({ description: 'Custom format name' }),
})

export type CustomFormatRef = Schema.Schema.Type<typeof CustomFormatRefSchema>

export const ScoreBreakdownItemSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Custom format name' }),
  score: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Score assigned by the quality profile',
  }),
})

export type ScoreBreakdownItem = Schema.Schema.Type<typeof ScoreBreakdownItemSchema>

export const ArrInstanceSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Instance ID' }),
  name: Schema.String.annotate({ description: 'Display name' }),
  type: Schema.Literals(['radarr', 'sonarr']).annotate({ description: 'Type of Arr instance' }),
  url: Schema.String.annotate({
    description: "Instance URL used by Profilarr's backend for API calls",
  }),
  external_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
      jsonSchemaExamples: ['https://radarr.example.com'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'JSON array of tags' }),
  ),
  enabled: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Whether the instance is active (0 or 1)',
  }),
  library_refresh_interval: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Library cache refresh interval in minutes (0 = manual)',
  }),
  library_last_refreshed_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Last library refresh timestamp' }),
  ),
  detected_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
      jsonSchemaExamples: ['5.0.0.2569'],
    }),
  ),
  detected_api: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
      jsonSchemaExamples: ['v5'],
    }),
  ),
  detected_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'When the last successful version probe ran',
    }),
  ),
  created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
  updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
})

export type ArrInstance = Schema.Schema.Type<typeof ArrInstanceSchema>

export const DatabaseInstanceSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
  uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier' }),
  name: Schema.String.annotate({ description: 'Display name' }),
  repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
  sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Auto-sync interval in minutes (0 = manual only)',
  }),
  auto_pull: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Whether to automatically pull updates (0 or 1)',
  }),
  enabled: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Whether the database is active (0 or 1)',
  }),
  is_private: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Whether the repository is private (0 or 1)',
  }),
  local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Whether local ops editing is enabled (0 or 1)',
  }),
  git_user_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
  ),
  git_user_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
  ),
  conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
    description: 'How to handle conflicts between local tweaks and upstream updates',
  }),
  last_synced_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Last successful sync timestamp' }),
  ),
  created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
  updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
  hasPat: Schema.Boolean.annotate({ description: 'Whether a personal access token is configured' }),
})

export type DatabaseInstance = Schema.Schema.Type<typeof DatabaseInstanceSchema>

export const CreateDatabaseInputSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Display name (must be unique)' }),
  repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
  branch: Schema.optionalKey(
    Schema.String.annotate({
      description: "Git branch to clone (defaults to remote's default branch)",
    }),
  ),
  personal_access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'GitHub PAT for private repos and push access' }),
  ),
  git_user_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
  ),
  git_user_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
  ),
  sync_strategy: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
  auto_pull: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether to automatically pull updates',
  }),
  local_ops_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Force writes to local user ops even with a PAT (requires personal_access_token)',
  }),
  conflict_strategy: Schema.Literals(['override', 'align', 'ask'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('override')))
    .annotate({
      description:
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
    }),
})

export type CreateDatabaseInput = Schema.Schema.Type<typeof CreateDatabaseInputSchema>

export const UpdateDatabaseInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name (must be unique)' }),
  ),
  personal_access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'GitHub PAT for private repos and push access' }),
  ),
  git_user_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
  ),
  git_user_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
  ),
  sync_strategy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Auto-sync interval in minutes (0 = manual only)',
    }),
  ),
  auto_pull: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to automatically pull updates' }),
  ),
  local_ops_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Force writes to local user ops even with a PAT (requires personal_access_token)',
    }),
  ),
  conflict_strategy: Schema.optionalKey(
    Schema.Literals(['override', 'align', 'ask']).annotate({
      description:
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
    }),
  ),
}).annotate({ description: 'All fields are optional. Unknown fields are silently ignored.' })

export type UpdateDatabaseInput = Schema.Schema.Type<typeof UpdateDatabaseInputSchema>

export const SyncTriggerResponseSchema = Schema.Struct({
  jobId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}',
  }),
})

export type SyncTriggerResponse = Schema.Schema.Type<typeof SyncTriggerResponseSchema>

export const JobStatusSchema = Schema.Literals([
  'queued',
  'running',
  'success',
  'failed',
  'cancelled',
]).annotate({ description: 'Current state of the job in the queue' })

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const JobSourceSchema = Schema.Literals(['manual', 'schedule', 'system']).annotate({
  description: 'How the job was triggered',
})

export type JobSource = Schema.Schema.Type<typeof JobSourceSchema>

export const JobRunResultSchema = Schema.Struct({
  status: Schema.Literals(['success', 'failure', 'skipped', 'cancelled']).annotate({
    description: 'Outcome of the job execution',
  }),
  output: Schema.NullOr(Schema.String).annotate({
    description: 'Human-readable output from the handler',
  }),
  error: Schema.NullOr(Schema.String).annotate({ description: 'Error message if the job failed' }),
  durationMs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Execution time in milliseconds',
  }),
})

export type JobRunResult = Schema.Schema.Type<typeof JobRunResultSchema>

export const JobResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Job queue ID' }),
  jobType: Schema.String.annotate({
    description: 'Job type identifier (e.g. backup.create, arr.sync)',
  }),
  status: Schema.Literals(['queued', 'running', 'success', 'failed', 'cancelled']).annotate({
    description: 'Current state of the job in the queue',
  }),
  source: Schema.Literals(['manual', 'schedule', 'system']).annotate({
    description: 'How the job was triggered',
  }),
  createdAt: Schema.String.annotate({ description: 'When the job was enqueued' }),
  startedAt: Schema.NullOr(Schema.String).annotate({
    description: 'When execution started (null if still queued)',
  }),
  finishedAt: Schema.NullOr(Schema.String).annotate({
    description: 'When execution finished (null if not yet complete)',
  }),
  result: Schema.Union([
    Schema.Struct({
      status: Schema.Literals(['success', 'failure', 'skipped', 'cancelled']).annotate({
        description: 'Outcome of the job execution',
      }),
      output: Schema.NullOr(Schema.String).annotate({
        description: 'Human-readable output from the handler',
      }),
      error: Schema.NullOr(Schema.String).annotate({
        description: 'Error message if the job failed',
      }),
      durationMs: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Execution time in milliseconds',
      }),
    }),
    Schema.Null,
  ]).annotate({ description: 'Latest run result, or null if the job has not executed yet' }),
})

export type JobResponse = Schema.Schema.Type<typeof JobResponseSchema>

export const BackupFileSchema = Schema.Struct({
  filename: Schema.String.annotate({
    description: 'Backup archive filename',
    jsonSchemaExamples: ['backup-2026-03-15-100005.tar.gz'],
  }),
  created: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'File modification time (when the backup was created)' }),
  size: Schema.Number.check(Schema.isInt()).annotate({ description: 'File size in bytes' }),
  sizeFormatted: Schema.String.annotate({
    description: 'Human-readable file size',
    jsonSchemaExamples: ['12.34 MB'],
  }),
})

export type BackupFile = Schema.Schema.Type<typeof BackupFileSchema>

export const BackupCreateResponseSchema = Schema.Struct({
  jobId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
  }),
})

export type BackupCreateResponse = Schema.Schema.Type<typeof BackupCreateResponseSchema>

export const BackupUploadResponseSchema = Schema.Struct({
  filename: Schema.String.annotate({
    description: 'Stored filename (may differ from upload name)',
  }),
  size: Schema.Number.check(Schema.isInt()).annotate({ description: 'File size in bytes' }),
  sizeFormatted: Schema.String.annotate({ description: 'Human-readable file size' }),
})

export type BackupUploadResponse = Schema.Schema.Type<typeof BackupUploadResponseSchema>

export const BackupSettingsSchema = Schema.Struct({
  schedule: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).annotate({
    description: 'How often automatic backups run',
  }),
  retentionDays: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(365),
  ).annotate({ description: 'Days to keep backups before cleanup deletes them' }),
  enabled: Schema.Boolean.annotate({ description: 'Whether automatic backups are enabled' }),
  includeDatabase: Schema.Boolean.annotate({
    description: 'Whether to include the database in backups',
  }),
  compressionEnabled: Schema.Boolean.annotate({
    description: 'Whether backup compression is enabled',
  }),
})

export type BackupSettings = Schema.Schema.Type<typeof BackupSettingsSchema>

export const BackupSettingsUpdateSchema = Schema.Struct({
  schedule: Schema.optionalKey(Schema.Literals(['hourly', 'daily', 'weekly', 'monthly'])),
  retentionDays: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(365),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'All fields are optional. Only provided fields are updated.' })

export type BackupSettingsUpdate = Schema.Schema.Type<typeof BackupSettingsUpdateSchema>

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
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Instance ID' }),
        name: Schema.String.annotate({ description: 'Display name' }),
        type: Schema.Literals(['radarr', 'sonarr']).annotate({
          description: 'Type of Arr instance',
        }),
        url: Schema.String.annotate({
          description: "Instance URL used by Profilarr's backend for API calls",
        }),
        external_url: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
            jsonSchemaExamples: ['https://radarr.example.com'],
          }),
        ),
        tags: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'JSON array of tags' }),
        ),
        enabled: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Whether the instance is active (0 or 1)',
        }),
        library_refresh_interval: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Library cache refresh interval in minutes (0 = manual)',
        }),
        library_last_refreshed_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Last library refresh timestamp' }),
        ),
        detected_version: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
            jsonSchemaExamples: ['5.0.0.2569'],
          }),
        ),
        detected_api: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
            jsonSchemaExamples: ['v5'],
          }),
        ),
        detected_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'When the last successful version probe ran',
          }),
        ),
        created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
        updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
      }),
    ),
  ),
})

export const getDatabasesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
        uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier' }),
        name: Schema.String.annotate({ description: 'Display name' }),
        repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
        sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Auto-sync interval in minutes (0 = manual only)',
        }),
        auto_pull: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Whether to automatically pull updates (0 or 1)',
        }),
        enabled: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Whether the database is active (0 or 1)',
        }),
        is_private: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Whether the repository is private (0 or 1)',
        }),
        local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Whether local ops editing is enabled (0 or 1)',
        }),
        git_user_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
        ),
        git_user_email: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
        ),
        conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
          description: 'How to handle conflicts between local tweaks and upstream updates',
        }),
        last_synced_at: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Last successful sync timestamp' }),
        ),
        created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
        updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
        hasPat: Schema.Boolean.annotate({
          description: 'Whether a personal access token is configured',
        }),
      }),
    ),
  ),
})

export const postDatabasesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Display name (must be unique)' }),
      repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
      branch: Schema.optionalKey(
        Schema.String.annotate({
          description: "Git branch to clone (defaults to remote's default branch)",
        }),
      ),
      personal_access_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'GitHub PAT for private repos and push access' }),
      ),
      git_user_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
      ),
      git_user_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
      ),
      sync_strategy: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({ description: 'Auto-sync interval in minutes (0 = manual only)' }),
      auto_pull: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Whether to automatically pull updates',
      }),
      local_ops_enabled: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
      }),
      conflict_strategy: Schema.Literals(['override', 'align', 'ask'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('override')))
        .annotate({
          description:
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
      uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier' }),
      name: Schema.String.annotate({ description: 'Display name' }),
      repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
      sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Auto-sync interval in minutes (0 = manual only)',
      }),
      auto_pull: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether to automatically pull updates (0 or 1)',
      }),
      enabled: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether the database is active (0 or 1)',
      }),
      is_private: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether the repository is private (0 or 1)',
      }),
      local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether local ops editing is enabled (0 or 1)',
      }),
      git_user_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
      ),
      git_user_email: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
      ),
      conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
        description: 'How to handle conflicts between local tweaks and upstream updates',
      }),
      last_synced_at: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Last successful sync timestamp' }),
      ),
      created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
      updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
      hasPat: Schema.Boolean.annotate({
        description: 'Whether a personal access token is configured',
      }),
    }),
  ),
})

export const getDatabasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
      uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier' }),
      name: Schema.String.annotate({ description: 'Display name' }),
      repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
      sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Auto-sync interval in minutes (0 = manual only)',
      }),
      auto_pull: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether to automatically pull updates (0 or 1)',
      }),
      enabled: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether the database is active (0 or 1)',
      }),
      is_private: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether the repository is private (0 or 1)',
      }),
      local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether local ops editing is enabled (0 or 1)',
      }),
      git_user_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
      ),
      git_user_email: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
      ),
      conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
        description: 'How to handle conflicts between local tweaks and upstream updates',
      }),
      last_synced_at: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Last successful sync timestamp' }),
      ),
      created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
      updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
      hasPat: Schema.Boolean.annotate({
        description: 'Whether a personal access token is configured',
      }),
    }),
  ),
})

export const deleteDatabasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchDatabasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Display name (must be unique)' }),
      ),
      personal_access_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'GitHub PAT for private repos and push access' }),
      ),
      git_user_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
      ),
      git_user_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Required when personal_access_token is set' }),
      ),
      sync_strategy: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Auto-sync interval in minutes (0 = manual only)',
        }),
      ),
      auto_pull: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether to automatically pull updates' }),
      ),
      local_ops_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Force writes to local user ops even with a PAT (requires personal_access_token)',
        }),
      ),
      conflict_strategy: Schema.optionalKey(
        Schema.Literals(['override', 'align', 'ask']).annotate({
          description:
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        }),
      ),
    }).annotate({ description: 'All fields are optional. Unknown fields are silently ignored.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
      uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier' }),
      name: Schema.String.annotate({ description: 'Display name' }),
      repository_url: Schema.String.annotate({ description: 'GitHub repository URL' }),
      sync_strategy: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Auto-sync interval in minutes (0 = manual only)',
      }),
      auto_pull: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether to automatically pull updates (0 or 1)',
      }),
      enabled: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether the database is active (0 or 1)',
      }),
      is_private: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether the repository is private (0 or 1)',
      }),
      local_ops_enabled: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Whether local ops editing is enabled (0 or 1)',
      }),
      git_user_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Git user name for commits' }),
      ),
      git_user_email: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Git user email for commits' }),
      ),
      conflict_strategy: Schema.Literals(['override', 'align', 'ask']).annotate({
        description: 'How to handle conflicts between local tweaks and upstream updates',
      }),
      last_synced_at: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Last successful sync timestamp' }),
      ),
      created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
      updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
      hasPat: Schema.Boolean.annotate({
        description: 'Whether a personal access token is configured',
      }),
    }),
  ),
})

export const postDatabasesIdSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Job queue ID to poll via GET /api/v1/jobs/{jobId}',
      }),
    }),
  ),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literals(['healthy', 'degraded', 'unhealthy']).annotate({
        description: 'Overall health status',
      }),
      timestamp: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Current server time' }),
    }),
  ),
})

export const getStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.annotate({ description: 'Application version' }),
      uptime: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Server uptime in seconds',
      }),
      timezone: Schema.String.annotate({
        description: 'Server timezone (IANA, e.g. "America/New_York")',
      }),
      databases: Schema.Array(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Database instance ID' }),
          name: Schema.String.annotate({ description: 'Display name' }),
          enabled: Schema.Boolean.annotate({ description: 'Whether the database is active' }),
          lastSyncedAt: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'Last successful sync check timestamp' }),
          syncStrategy: Schema.Literals(['manual', 'auto']).annotate({
            description: 'Sync strategy',
          }),
          counts: Schema.Struct({
            customFormats: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of custom formats',
            }),
            qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of quality profiles',
            }),
            regularExpressions: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of regular expressions',
            }),
            delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of delay profiles',
            }),
          }),
        }),
      ),
      arrs: Schema.Array(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Arr instance ID' }),
          name: Schema.String.annotate({ description: 'Display name' }),
          type: Schema.Literals(['radarr', 'sonarr']).annotate({
            description: 'Arr application type',
          }),
          enabled: Schema.Boolean.annotate({ description: 'Whether the instance is active' }),
          sync: Schema.Struct({
            qualityProfiles: Schema.Struct({
              count: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of synced quality profiles',
              }),
              status: Schema.String.annotate({
                description: 'Sync status (idle, pending, in_progress, failed)',
              }),
              lastSyncedAt: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'Last successful sync timestamp' }),
            }),
            delayProfiles: Schema.Struct({
              configured: Schema.Boolean.annotate({
                description: 'Whether this sync section has been configured',
              }),
              status: Schema.String.annotate({
                description: 'Sync status (idle, pending, in_progress, failed)',
              }),
              lastSyncedAt: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'Last successful sync timestamp' }),
            }),
            mediaManagement: Schema.Struct({
              configured: Schema.Boolean.annotate({
                description: 'Whether this sync section has been configured',
              }),
              status: Schema.String.annotate({
                description: 'Sync status (idle, pending, in_progress, failed)',
              }),
              lastSyncedAt: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'Last successful sync timestamp' }),
            }),
          }),
          drift: Schema.Union([
            Schema.Struct({
              lastCheckedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When drift was last checked' }),
              drifted: Schema.Boolean.annotate({ description: 'Whether any section has drifted' }),
              details: Schema.Struct({
                qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of drifted quality profiles',
                }),
                delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of drifted delay profiles',
                }),
                mediaManagement: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of drifted media management configs',
                }),
              }),
            }),
            Schema.Null,
          ]).annotate({ description: 'Drift detection result (null until implemented)' }),
        }),
      ),
      jobs: Schema.Struct({
        active: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of currently running jobs',
        }),
        queued: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of queued jobs',
        }),
        nextRunAt: Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Earliest scheduled job run time' }),
      }),
      backups: Schema.Struct({
        enabled: Schema.Boolean.annotate({ description: 'Whether automatic backups are enabled' }),
        lastBackupAt: Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Timestamp of last backup' }),
      }),
      announcements: Schema.Struct({
        unread: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
        }),
      }),
    }),
  ),
})

export const getOpenapiJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Job queue ID' }),
      jobType: Schema.String.annotate({
        description: 'Job type identifier (e.g. backup.create, arr.sync)',
      }),
      status: Schema.Literals(['queued', 'running', 'success', 'failed', 'cancelled']).annotate({
        description: 'Current state of the job in the queue',
      }),
      source: Schema.Literals(['manual', 'schedule', 'system']).annotate({
        description: 'How the job was triggered',
      }),
      createdAt: Schema.String.annotate({ description: 'When the job was enqueued' }),
      startedAt: Schema.NullOr(Schema.String).annotate({
        description: 'When execution started (null if still queued)',
      }),
      finishedAt: Schema.NullOr(Schema.String).annotate({
        description: 'When execution finished (null if not yet complete)',
      }),
      result: Schema.Union([
        Schema.Struct({
          status: Schema.Literals(['success', 'failure', 'skipped', 'cancelled']).annotate({
            description: 'Outcome of the job execution',
          }),
          output: Schema.NullOr(Schema.String).annotate({
            description: 'Human-readable output from the handler',
          }),
          error: Schema.NullOr(Schema.String).annotate({
            description: 'Error message if the job failed',
          }),
          durationMs: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Execution time in milliseconds',
          }),
        }),
        Schema.Null,
      ]).annotate({ description: 'Latest run result, or null if the job has not executed yet' }),
    }),
  ),
})

export const getBackupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        filename: Schema.String.annotate({
          description: 'Backup archive filename',
          jsonSchemaExamples: ['backup-2026-03-15-100005.tar.gz'],
        }),
        created: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'File modification time (when the backup was created)' }),
        size: Schema.Number.check(Schema.isInt()).annotate({ description: 'File size in bytes' }),
        sizeFormatted: Schema.String.annotate({
          description: 'Human-readable file size',
          jsonSchemaExamples: ['12.34 MB'],
        }),
      }),
    ),
  ),
})

export const postBackupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
      }),
    }),
  ),
})

export const getBackupsFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const deleteBackupsFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }) }),
  ),
})

export const postBackupsUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description: 'The `.tar.gz` backup archive to upload',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      filename: Schema.String.annotate({
        description: 'Stored filename (may differ from upload name)',
      }),
      size: Schema.Number.check(Schema.isInt()).annotate({ description: 'File size in bytes' }),
      sizeFormatted: Schema.String.annotate({ description: 'Human-readable file size' }),
    }),
  ),
})

export const getBackupsSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      schedule: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).annotate({
        description: 'How often automatic backups run',
      }),
      retentionDays: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(365),
      ).annotate({ description: 'Days to keep backups before cleanup deletes them' }),
      enabled: Schema.Boolean.annotate({ description: 'Whether automatic backups are enabled' }),
      includeDatabase: Schema.Boolean.annotate({
        description: 'Whether to include the database in backups',
      }),
      compressionEnabled: Schema.Boolean.annotate({
        description: 'Whether backup compression is enabled',
      }),
    }),
  ),
})

export const patchBackupsSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      schedule: Schema.optionalKey(Schema.Literals(['hourly', 'daily', 'weekly', 'monthly'])),
      retentionDays: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(365),
        ),
      ),
      enabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ description: 'All fields are optional. Only provided fields are updated.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      schedule: Schema.Literals(['hourly', 'daily', 'weekly', 'monthly']).annotate({
        description: 'How often automatic backups run',
      }),
      retentionDays: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(365),
      ).annotate({ description: 'Days to keep backups before cleanup deletes them' }),
      enabled: Schema.Boolean.annotate({ description: 'Whether automatic backups are enabled' }),
      includeDatabase: Schema.Boolean.annotate({
        description: 'Whether to include the database in backups',
      }),
      compressionEnabled: Schema.Boolean.annotate({
        description: 'Whether backup compression is enabled',
      }),
    }),
  ),
})

export const getAnnouncementsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: 'ULID, immutable once published.' }),
        title: Schema.String,
        severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
          description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
        }),
        publishedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'ISO-8601 UTC. Drives sort order.' }),
        expiresAt: Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Null = no expiry.' }),
        minVersion: Schema.NullOr(Schema.String).annotate({
          description: 'Minimum running version for this announcement to apply.',
        }),
        maxVersion: Schema.NullOr(Schema.String).annotate({
          description: 'Maximum running version for this announcement to apply.',
        }),
        link: Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({ description: 'Optional external "Read more" URL.' }),
        readAt: Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'When the announcement was opened in the app. Null = unread.' }),
      }).annotate({ description: 'Announcement without body. Returned by the list endpoint.' }),
    ),
  ),
})

export const getAnnouncementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      title: Schema.String,
      severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
        description: 'Severity level. `critical` is reserved for genuine break-glass messages.',
      }),
      publishedAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      expiresAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      minVersion: Schema.NullOr(Schema.String),
      maxVersion: Schema.NullOr(Schema.String),
      link: Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      readAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      body: Schema.NullOr(Schema.String).annotate({
        description:
          'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
      }),
    }).annotate({
      description: 'Announcement with the full markdown body. Returned by the detail endpoint.',
    }),
  ),
})
