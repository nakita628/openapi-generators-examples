import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const HealthStatusSchema = v.pipe(
  v.picklist(['healthy', 'degraded', 'unhealthy']),
  v.description('Overall health status'),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const ErrorResponseSchema = v.object({
  error: v.pipe(
    v.string(),
    v.description('Error message'),
    v.metadata({ examples: ['Unauthorized'] }),
  ),
})

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const HealthCheckResponseSchema = v.object({
  status: v.pipe(
    v.picklist(['healthy', 'degraded', 'unhealthy']),
    v.description('Overall health status'),
  ),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Current server time'),
  ),
})

export type HealthCheckResponse = v.InferOutput<typeof HealthCheckResponseSchema>

export const StatusResponseSchema = v.object({
  version: v.pipe(v.string(), v.description('Application version')),
  uptime: v.pipe(v.pipe(v.number(), v.integer()), v.description('Server uptime in seconds')),
  timezone: v.pipe(v.string(), v.description('Server timezone (IANA, e.g. "America/New_York")')),
  databases: v.array(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
      name: v.pipe(v.string(), v.description('Display name')),
      enabled: v.pipe(v.boolean(), v.description('Whether the database is active')),
      lastSyncedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Last successful sync check timestamp'),
      ),
      syncStrategy: v.pipe(v.picklist(['manual', 'auto']), v.description('Sync strategy')),
      counts: v.object({
        customFormats: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of custom formats'),
        ),
        qualityProfiles: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of quality profiles'),
        ),
        regularExpressions: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of regular expressions'),
        ),
        delayProfiles: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of delay profiles'),
        ),
      }),
    }),
  ),
  arrs: v.array(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Arr instance ID')),
      name: v.pipe(v.string(), v.description('Display name')),
      type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Arr application type')),
      enabled: v.pipe(v.boolean(), v.description('Whether the instance is active')),
      sync: v.object({
        qualityProfiles: v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of synced quality profiles'),
          ),
          status: v.pipe(
            v.string(),
            v.description('Sync status (idle, pending, in_progress, failed)'),
          ),
          lastSyncedAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Last successful sync timestamp'),
          ),
        }),
        delayProfiles: v.object({
          configured: v.pipe(
            v.boolean(),
            v.description('Whether this sync section has been configured'),
          ),
          status: v.pipe(
            v.string(),
            v.description('Sync status (idle, pending, in_progress, failed)'),
          ),
          lastSyncedAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Last successful sync timestamp'),
          ),
        }),
        mediaManagement: v.object({
          configured: v.pipe(
            v.boolean(),
            v.description('Whether this sync section has been configured'),
          ),
          status: v.pipe(
            v.string(),
            v.description('Sync status (idle, pending, in_progress, failed)'),
          ),
          lastSyncedAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Last successful sync timestamp'),
          ),
        }),
      }),
      drift: v.pipe(
        v.union([
          v.object({
            lastCheckedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When drift was last checked'),
            ),
            drifted: v.pipe(v.boolean(), v.description('Whether any section has drifted')),
            details: v.object({
              qualityProfiles: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of drifted quality profiles'),
              ),
              delayProfiles: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of drifted delay profiles'),
              ),
              mediaManagement: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of drifted media management configs'),
              ),
            }),
          }),
          v.null(),
        ]),
        v.description('Drift detection result (null until implemented)'),
      ),
    }),
  ),
  jobs: v.object({
    active: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of currently running jobs'),
    ),
    queued: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of queued jobs')),
    nextRunAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Earliest scheduled job run time'),
    ),
  }),
  backups: v.object({
    enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
    lastBackupAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Timestamp of last backup'),
    ),
  }),
  announcements: v.object({
    unread: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
      ),
    ),
  }),
})

export type StatusResponse = v.InferOutput<typeof StatusResponseSchema>

export const StatusDatabaseSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
  name: v.pipe(v.string(), v.description('Display name')),
  enabled: v.pipe(v.boolean(), v.description('Whether the database is active')),
  lastSyncedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Last successful sync check timestamp'),
  ),
  syncStrategy: v.pipe(v.picklist(['manual', 'auto']), v.description('Sync strategy')),
  counts: v.object({
    customFormats: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of custom formats'),
    ),
    qualityProfiles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of quality profiles'),
    ),
    regularExpressions: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of regular expressions'),
    ),
    delayProfiles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of delay profiles'),
    ),
  }),
})

export type StatusDatabase = v.InferOutput<typeof StatusDatabaseSchema>

export const StatusDatabaseCountsSchema = v.object({
  customFormats: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of custom formats')),
  qualityProfiles: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of quality profiles'),
  ),
  regularExpressions: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of regular expressions'),
  ),
  delayProfiles: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of delay profiles')),
})

export type StatusDatabaseCounts = v.InferOutput<typeof StatusDatabaseCountsSchema>

export const StatusArrSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Arr instance ID')),
  name: v.pipe(v.string(), v.description('Display name')),
  type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Arr application type')),
  enabled: v.pipe(v.boolean(), v.description('Whether the instance is active')),
  sync: v.object({
    qualityProfiles: v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of synced quality profiles'),
      ),
      status: v.pipe(v.string(), v.description('Sync status (idle, pending, in_progress, failed)')),
      lastSyncedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Last successful sync timestamp'),
      ),
    }),
    delayProfiles: v.object({
      configured: v.pipe(
        v.boolean(),
        v.description('Whether this sync section has been configured'),
      ),
      status: v.pipe(v.string(), v.description('Sync status (idle, pending, in_progress, failed)')),
      lastSyncedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Last successful sync timestamp'),
      ),
    }),
    mediaManagement: v.object({
      configured: v.pipe(
        v.boolean(),
        v.description('Whether this sync section has been configured'),
      ),
      status: v.pipe(v.string(), v.description('Sync status (idle, pending, in_progress, failed)')),
      lastSyncedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Last successful sync timestamp'),
      ),
    }),
  }),
  drift: v.pipe(
    v.union([
      v.object({
        lastCheckedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When drift was last checked'),
        ),
        drifted: v.pipe(v.boolean(), v.description('Whether any section has drifted')),
        details: v.object({
          qualityProfiles: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of drifted quality profiles'),
          ),
          delayProfiles: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of drifted delay profiles'),
          ),
          mediaManagement: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of drifted media management configs'),
          ),
        }),
      }),
      v.null(),
    ]),
    v.description('Drift detection result (null until implemented)'),
  ),
})

export type StatusArr = v.InferOutput<typeof StatusArrSchema>

export const StatusArrSyncSchema = v.object({
  qualityProfiles: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of synced quality profiles'),
    ),
    status: v.pipe(v.string(), v.description('Sync status (idle, pending, in_progress, failed)')),
    lastSyncedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last successful sync timestamp'),
    ),
  }),
  delayProfiles: v.object({
    configured: v.pipe(v.boolean(), v.description('Whether this sync section has been configured')),
    status: v.pipe(v.string(), v.description('Sync status (idle, pending, in_progress, failed)')),
    lastSyncedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last successful sync timestamp'),
    ),
  }),
  mediaManagement: v.object({
    configured: v.pipe(v.boolean(), v.description('Whether this sync section has been configured')),
    status: v.pipe(v.string(), v.description('Sync status (idle, pending, in_progress, failed)')),
    lastSyncedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Last successful sync timestamp'),
    ),
  }),
})

export type StatusArrSync = v.InferOutput<typeof StatusArrSyncSchema>

export const StatusArrSyncQualityProfilesSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of synced quality profiles'),
  ),
  status: v.pipe(v.string(), v.description('Sync status (idle, pending, in_progress, failed)')),
  lastSyncedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Last successful sync timestamp'),
  ),
})

export type StatusArrSyncQualityProfiles = v.InferOutput<typeof StatusArrSyncQualityProfilesSchema>

export const StatusArrSyncSectionSchema = v.object({
  configured: v.pipe(v.boolean(), v.description('Whether this sync section has been configured')),
  status: v.pipe(v.string(), v.description('Sync status (idle, pending, in_progress, failed)')),
  lastSyncedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Last successful sync timestamp'),
  ),
})

export type StatusArrSyncSection = v.InferOutput<typeof StatusArrSyncSectionSchema>

export const StatusArrDriftSchema = v.object({
  lastCheckedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When drift was last checked'),
  ),
  drifted: v.pipe(v.boolean(), v.description('Whether any section has drifted')),
  details: v.object({
    qualityProfiles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of drifted quality profiles'),
    ),
    delayProfiles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of drifted delay profiles'),
    ),
    mediaManagement: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of drifted media management configs'),
    ),
  }),
})

export type StatusArrDrift = v.InferOutput<typeof StatusArrDriftSchema>

export const StatusJobsSchema = v.object({
  active: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of currently running jobs'),
  ),
  queued: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of queued jobs')),
  nextRunAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Earliest scheduled job run time'),
  ),
})

export type StatusJobs = v.InferOutput<typeof StatusJobsSchema>

export const StatusBackupsSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
  lastBackupAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Timestamp of last backup'),
  ),
})

export type StatusBackups = v.InferOutput<typeof StatusBackupsSchema>

export const StatusAnnouncementsSchema = v.object({
  unread: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
    ),
  ),
})

export type StatusAnnouncements = v.InferOutput<typeof StatusAnnouncementsSchema>

export const AnnouncementSeveritySchema = v.pipe(
  v.picklist(['info', 'warning', 'critical']),
  v.description('Severity level. `critical` is reserved for genuine break-glass messages.'),
)

export type AnnouncementSeverity = v.InferOutput<typeof AnnouncementSeveritySchema>

export const AnnouncementSummarySchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('ULID, immutable once published.')),
    title: v.string(),
    severity: v.pipe(
      v.picklist(['info', 'warning', 'critical']),
      v.description('Severity level. `critical` is reserved for genuine break-glass messages.'),
    ),
    publishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO-8601 UTC. Drives sort order.'),
    ),
    expiresAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Null = no expiry.'),
    ),
    minVersion: v.pipe(
      v.nullable(v.string()),
      v.description('Minimum running version for this announcement to apply.'),
    ),
    maxVersion: v.pipe(
      v.nullable(v.string()),
      v.description('Maximum running version for this announcement to apply.'),
    ),
    link: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('Optional external "Read more" URL.'),
    ),
    readAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the announcement was opened in the app. Null = unread.'),
    ),
  }),
  v.description('Announcement without body. Returned by the list endpoint.'),
)

export type AnnouncementSummary = v.InferOutput<typeof AnnouncementSummarySchema>

export const AnnouncementDetailSchema = v.pipe(
  v.object({
    id: v.string(),
    title: v.string(),
    severity: v.pipe(
      v.picklist(['info', 'warning', 'critical']),
      v.description('Severity level. `critical` is reserved for genuine break-glass messages.'),
    ),
    publishedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expiresAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    minVersion: v.nullable(v.string()),
    maxVersion: v.nullable(v.string()),
    link: v.nullable(v.pipe(v.string(), v.url())),
    readAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    body: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
      ),
    ),
  }),
  v.description('Announcement with the full markdown body. Returned by the detail endpoint.'),
)

export type AnnouncementDetail = v.InferOutput<typeof AnnouncementDetailSchema>

export const ArrTypeSchema = v.pipe(
  v.picklist(['radarr', 'sonarr']),
  v.description('Type of Arr instance'),
)

export type ArrType = v.InferOutput<typeof ArrTypeSchema>

export const CustomFormatRefSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Custom format ID')),
  name: v.pipe(v.string(), v.description('Custom format name')),
})

export type CustomFormatRef = v.InferOutput<typeof CustomFormatRefSchema>

export const ScoreBreakdownItemSchema = v.object({
  name: v.pipe(v.string(), v.description('Custom format name')),
  score: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Score assigned by the quality profile'),
  ),
})

export type ScoreBreakdownItem = v.InferOutput<typeof ScoreBreakdownItemSchema>

export const ArrInstanceSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Instance ID')),
  name: v.pipe(v.string(), v.description('Display name')),
  type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Type of Arr instance')),
  url: v.pipe(v.string(), v.description("Instance URL used by Profilarr's backend for API calls")),
  external_url: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
      ),
      v.metadata({ examples: ['https://radarr.example.com'] }),
    ),
  ),
  tags: v.optional(v.pipe(v.nullable(v.string()), v.description('JSON array of tags'))),
  enabled: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Whether the instance is active (0 or 1)'),
  ),
  library_refresh_interval: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Library cache refresh interval in minutes (0 = manual)'),
  ),
  library_last_refreshed_at: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Last library refresh timestamp')),
  ),
  detected_version: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
      ),
      v.metadata({ examples: ['5.0.0.2569'] }),
    ),
  ),
  detected_api: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
      ),
      v.metadata({ examples: ['v5'] }),
    ),
  ),
  detected_at: v.optional(
    v.pipe(v.nullable(v.string()), v.description('When the last successful version probe ran')),
  ),
  created_at: v.pipe(v.string(), v.description('Creation timestamp')),
  updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
})

export type ArrInstance = v.InferOutput<typeof ArrInstanceSchema>

export const DatabaseInstanceSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier'),
  ),
  name: v.pipe(v.string(), v.description('Display name')),
  repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
  sync_strategy: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Auto-sync interval in minutes (0 = manual only)'),
  ),
  auto_pull: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Whether to automatically pull updates (0 or 1)'),
  ),
  enabled: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Whether the database is active (0 or 1)'),
  ),
  is_private: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Whether the repository is private (0 or 1)'),
  ),
  local_ops_enabled: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Whether local ops editing is enabled (0 or 1)'),
  ),
  git_user_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
  ),
  git_user_email: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
  ),
  conflict_strategy: v.pipe(
    v.picklist(['override', 'align', 'ask']),
    v.description('How to handle conflicts between local tweaks and upstream updates'),
  ),
  last_synced_at: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
  ),
  created_at: v.pipe(v.string(), v.description('Creation timestamp')),
  updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
  hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
})

export type DatabaseInstance = v.InferOutput<typeof DatabaseInstanceSchema>

export const CreateDatabaseInputSchema = v.object({
  name: v.pipe(v.string(), v.description('Display name (must be unique)')),
  repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
  branch: v.optional(
    v.pipe(v.string(), v.description("Git branch to clone (defaults to remote's default branch)")),
  ),
  personal_access_token: v.optional(
    v.pipe(v.string(), v.description('GitHub PAT for private repos and push access')),
  ),
  git_user_name: v.optional(
    v.pipe(v.string(), v.description('Required when personal_access_token is set')),
  ),
  git_user_email: v.optional(
    v.pipe(v.string(), v.description('Required when personal_access_token is set')),
  ),
  sync_strategy: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Auto-sync interval in minutes (0 = manual only)'),
  ),
  auto_pull: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to automatically pull updates'),
  ),
  local_ops_enabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Force writes to local user ops even with a PAT (requires personal_access_token)',
    ),
  ),
  conflict_strategy: v.pipe(
    v.optional(v.picklist(['override', 'align', 'ask']), 'override'),
    v.description(
      'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
    ),
  ),
})

export type CreateDatabaseInput = v.InferOutput<typeof CreateDatabaseInputSchema>

export const UpdateDatabaseInputSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Display name (must be unique)')),
      personal_access_token: v.pipe(
        v.string(),
        v.description('GitHub PAT for private repos and push access'),
      ),
      git_user_name: v.pipe(
        v.string(),
        v.description('Required when personal_access_token is set'),
      ),
      git_user_email: v.pipe(
        v.string(),
        v.description('Required when personal_access_token is set'),
      ),
      sync_strategy: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Auto-sync interval in minutes (0 = manual only)'),
      ),
      auto_pull: v.pipe(v.boolean(), v.description('Whether to automatically pull updates')),
      local_ops_enabled: v.pipe(
        v.boolean(),
        v.description(
          'Force writes to local user ops even with a PAT (requires personal_access_token)',
        ),
      ),
      conflict_strategy: v.pipe(
        v.picklist(['override', 'align', 'ask']),
        v.description(
          'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
        ),
      ),
    }),
  ),
  v.description('All fields are optional. Unknown fields are silently ignored.'),
)

export type UpdateDatabaseInput = v.InferOutput<typeof UpdateDatabaseInputSchema>

export const SyncTriggerResponseSchema = v.object({
  jobId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
  ),
})

export type SyncTriggerResponse = v.InferOutput<typeof SyncTriggerResponseSchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['queued', 'running', 'success', 'failed', 'cancelled']),
  v.description('Current state of the job in the queue'),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobSourceSchema = v.pipe(
  v.picklist(['manual', 'schedule', 'system']),
  v.description('How the job was triggered'),
)

export type JobSource = v.InferOutput<typeof JobSourceSchema>

export const JobRunResultSchema = v.object({
  status: v.pipe(
    v.picklist(['success', 'failure', 'skipped', 'cancelled']),
    v.description('Outcome of the job execution'),
  ),
  output: v.pipe(v.nullable(v.string()), v.description('Human-readable output from the handler')),
  error: v.pipe(v.nullable(v.string()), v.description('Error message if the job failed')),
  durationMs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Execution time in milliseconds'),
  ),
})

export type JobRunResult = v.InferOutput<typeof JobRunResultSchema>

export const JobResponseSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Job queue ID')),
  jobType: v.pipe(v.string(), v.description('Job type identifier (e.g. backup.create, arr.sync)')),
  status: v.pipe(
    v.picklist(['queued', 'running', 'success', 'failed', 'cancelled']),
    v.description('Current state of the job in the queue'),
  ),
  source: v.pipe(
    v.picklist(['manual', 'schedule', 'system']),
    v.description('How the job was triggered'),
  ),
  createdAt: v.pipe(v.string(), v.description('When the job was enqueued')),
  startedAt: v.pipe(
    v.nullable(v.string()),
    v.description('When execution started (null if still queued)'),
  ),
  finishedAt: v.pipe(
    v.nullable(v.string()),
    v.description('When execution finished (null if not yet complete)'),
  ),
  result: v.pipe(
    v.union([
      v.object({
        status: v.pipe(
          v.picklist(['success', 'failure', 'skipped', 'cancelled']),
          v.description('Outcome of the job execution'),
        ),
        output: v.pipe(
          v.nullable(v.string()),
          v.description('Human-readable output from the handler'),
        ),
        error: v.pipe(v.nullable(v.string()), v.description('Error message if the job failed')),
        durationMs: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Execution time in milliseconds'),
        ),
      }),
      v.null(),
    ]),
    v.description('Latest run result, or null if the job has not executed yet'),
  ),
})

export type JobResponse = v.InferOutput<typeof JobResponseSchema>

export const BackupFileSchema = v.object({
  filename: v.pipe(
    v.string(),
    v.description('Backup archive filename'),
    v.metadata({ examples: ['backup-2026-03-15-100005.tar.gz'] }),
  ),
  created: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('File modification time (when the backup was created)'),
  ),
  size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
  sizeFormatted: v.pipe(
    v.string(),
    v.description('Human-readable file size'),
    v.metadata({ examples: ['12.34 MB'] }),
  ),
})

export type BackupFile = v.InferOutput<typeof BackupFileSchema>

export const BackupCreateResponseSchema = v.object({
  jobId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.'),
  ),
})

export type BackupCreateResponse = v.InferOutput<typeof BackupCreateResponseSchema>

export const BackupUploadResponseSchema = v.object({
  filename: v.pipe(v.string(), v.description('Stored filename (may differ from upload name)')),
  size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
  sizeFormatted: v.pipe(v.string(), v.description('Human-readable file size')),
})

export type BackupUploadResponse = v.InferOutput<typeof BackupUploadResponseSchema>

export const BackupSettingsSchema = v.object({
  schedule: v.pipe(
    v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
    v.description('How often automatic backups run'),
  ),
  retentionDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
    v.description('Days to keep backups before cleanup deletes them'),
  ),
  enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
  includeDatabase: v.pipe(v.boolean(), v.description('Whether to include the database in backups')),
  compressionEnabled: v.pipe(v.boolean(), v.description('Whether backup compression is enabled')),
})

export type BackupSettings = v.InferOutput<typeof BackupSettingsSchema>

export const BackupSettingsUpdateSchema = v.pipe(
  v.partial(
    v.object({
      schedule: v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
      retentionDays: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
      enabled: v.boolean(),
    }),
  ),
  v.description('All fields are optional. Only provided fields are updated.'),
)

export type BackupSettingsUpdate = v.InferOutput<typeof BackupSettingsUpdateSchema>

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
  response: v.array(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Instance ID')),
      name: v.pipe(v.string(), v.description('Display name')),
      type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Type of Arr instance')),
      url: v.pipe(
        v.string(),
        v.description("Instance URL used by Profilarr's backend for API calls"),
      ),
      external_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
          ),
          v.metadata({ examples: ['https://radarr.example.com'] }),
        ),
      ),
      tags: v.optional(v.pipe(v.nullable(v.string()), v.description('JSON array of tags'))),
      enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the instance is active (0 or 1)'),
      ),
      library_refresh_interval: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Library cache refresh interval in minutes (0 = manual)'),
      ),
      library_last_refreshed_at: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Last library refresh timestamp')),
      ),
      detected_version: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
          ),
          v.metadata({ examples: ['5.0.0.2569'] }),
        ),
      ),
      detected_api: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
          ),
          v.metadata({ examples: ['v5'] }),
        ),
      ),
      detected_at: v.optional(
        v.pipe(v.nullable(v.string()), v.description('When the last successful version probe ran')),
      ),
      created_at: v.pipe(v.string(), v.description('Creation timestamp')),
      updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
    }),
  ),
})

export const getDatabasesHandler = defineHandler({
  response: v.array(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
      uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier'),
      ),
      name: v.pipe(v.string(), v.description('Display name')),
      repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
      sync_strategy: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Auto-sync interval in minutes (0 = manual only)'),
      ),
      auto_pull: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether to automatically pull updates (0 or 1)'),
      ),
      enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the database is active (0 or 1)'),
      ),
      is_private: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether the repository is private (0 or 1)'),
      ),
      local_ops_enabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Whether local ops editing is enabled (0 or 1)'),
      ),
      git_user_name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
      ),
      git_user_email: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
      ),
      conflict_strategy: v.pipe(
        v.picklist(['override', 'align', 'ask']),
        v.description('How to handle conflicts between local tweaks and upstream updates'),
      ),
      last_synced_at: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
      ),
      created_at: v.pipe(v.string(), v.description('Creation timestamp')),
      updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
      hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
    }),
  ),
})

export const postDatabasesHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.description('Display name (must be unique)')),
    repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description("Git branch to clone (defaults to remote's default branch)"),
      ),
    ),
    personal_access_token: v.optional(
      v.pipe(v.string(), v.description('GitHub PAT for private repos and push access')),
    ),
    git_user_name: v.optional(
      v.pipe(v.string(), v.description('Required when personal_access_token is set')),
    ),
    git_user_email: v.optional(
      v.pipe(v.string(), v.description('Required when personal_access_token is set')),
    ),
    sync_strategy: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('Auto-sync interval in minutes (0 = manual only)'),
    ),
    auto_pull: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to automatically pull updates'),
    ),
    local_ops_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Force writes to local user ops even with a PAT (requires personal_access_token)',
      ),
    ),
    conflict_strategy: v.pipe(
      v.optional(v.picklist(['override', 'align', 'ask']), 'override'),
      v.description(
        'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier'),
    ),
    name: v.pipe(v.string(), v.description('Display name')),
    repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
    sync_strategy: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Auto-sync interval in minutes (0 = manual only)'),
    ),
    auto_pull: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether to automatically pull updates (0 or 1)'),
    ),
    enabled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether the database is active (0 or 1)'),
    ),
    is_private: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether the repository is private (0 or 1)'),
    ),
    local_ops_enabled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether local ops editing is enabled (0 or 1)'),
    ),
    git_user_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
    ),
    git_user_email: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
    ),
    conflict_strategy: v.pipe(
      v.picklist(['override', 'align', 'ask']),
      v.description('How to handle conflicts between local tweaks and upstream updates'),
    ),
    last_synced_at: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
    ),
    created_at: v.pipe(v.string(), v.description('Creation timestamp')),
    updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
    hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
  }),
})

export const getDatabasesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier'),
    ),
    name: v.pipe(v.string(), v.description('Display name')),
    repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
    sync_strategy: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Auto-sync interval in minutes (0 = manual only)'),
    ),
    auto_pull: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether to automatically pull updates (0 or 1)'),
    ),
    enabled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether the database is active (0 or 1)'),
    ),
    is_private: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether the repository is private (0 or 1)'),
    ),
    local_ops_enabled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether local ops editing is enabled (0 or 1)'),
    ),
    git_user_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
    ),
    git_user_email: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
    ),
    conflict_strategy: v.pipe(
      v.picklist(['override', 'align', 'ask']),
      v.description('How to handle conflicts between local tweaks and upstream updates'),
    ),
    last_synced_at: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
    ),
    created_at: v.pipe(v.string(), v.description('Creation timestamp')),
    updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
    hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
  }),
})

export const deleteDatabasesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDatabasesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Display name (must be unique)')),
        personal_access_token: v.pipe(
          v.string(),
          v.description('GitHub PAT for private repos and push access'),
        ),
        git_user_name: v.pipe(
          v.string(),
          v.description('Required when personal_access_token is set'),
        ),
        git_user_email: v.pipe(
          v.string(),
          v.description('Required when personal_access_token is set'),
        ),
        sync_strategy: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Auto-sync interval in minutes (0 = manual only)'),
        ),
        auto_pull: v.pipe(v.boolean(), v.description('Whether to automatically pull updates')),
        local_ops_enabled: v.pipe(
          v.boolean(),
          v.description(
            'Force writes to local user ops even with a PAT (requires personal_access_token)',
          ),
        ),
        conflict_strategy: v.pipe(
          v.picklist(['override', 'align', 'ask']),
          v.description(
            'How to handle conflicts (only valid without a PAT, or with PAT + local_ops_enabled)',
          ),
        ),
      }),
    ),
    v.description('All fields are optional. Unknown fields are silently ignored.'),
  ),
  response: v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier'),
    ),
    name: v.pipe(v.string(), v.description('Display name')),
    repository_url: v.pipe(v.string(), v.description('GitHub repository URL')),
    sync_strategy: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Auto-sync interval in minutes (0 = manual only)'),
    ),
    auto_pull: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether to automatically pull updates (0 or 1)'),
    ),
    enabled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether the database is active (0 or 1)'),
    ),
    is_private: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether the repository is private (0 or 1)'),
    ),
    local_ops_enabled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Whether local ops editing is enabled (0 or 1)'),
    ),
    git_user_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Git user name for commits')),
    ),
    git_user_email: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Git user email for commits')),
    ),
    conflict_strategy: v.pipe(
      v.picklist(['override', 'align', 'ask']),
      v.description('How to handle conflicts between local tweaks and upstream updates'),
    ),
    last_synced_at: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Last successful sync timestamp')),
    ),
    created_at: v.pipe(v.string(), v.description('Creation timestamp')),
    updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
    hasPat: v.pipe(v.boolean(), v.description('Whether a personal access token is configured')),
  }),
})

export const postDatabasesIdSyncHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.object({
    jobId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Job queue ID to poll via GET /api/v1/jobs/{jobId}'),
    ),
  }),
})

export const getHealthHandler = defineHandler({
  response: v.object({
    status: v.pipe(
      v.picklist(['healthy', 'degraded', 'unhealthy']),
      v.description('Overall health status'),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Current server time'),
    ),
  }),
})

export const getStatusHandler = defineHandler({
  response: v.object({
    version: v.pipe(v.string(), v.description('Application version')),
    uptime: v.pipe(v.pipe(v.number(), v.integer()), v.description('Server uptime in seconds')),
    timezone: v.pipe(v.string(), v.description('Server timezone (IANA, e.g. "America/New_York")')),
    databases: v.array(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
        name: v.pipe(v.string(), v.description('Display name')),
        enabled: v.pipe(v.boolean(), v.description('Whether the database is active')),
        lastSyncedAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Last successful sync check timestamp'),
        ),
        syncStrategy: v.pipe(v.picklist(['manual', 'auto']), v.description('Sync strategy')),
        counts: v.object({
          customFormats: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of custom formats'),
          ),
          qualityProfiles: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of quality profiles'),
          ),
          regularExpressions: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of regular expressions'),
          ),
          delayProfiles: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of delay profiles'),
          ),
        }),
      }),
    ),
    arrs: v.array(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Arr instance ID')),
        name: v.pipe(v.string(), v.description('Display name')),
        type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Arr application type')),
        enabled: v.pipe(v.boolean(), v.description('Whether the instance is active')),
        sync: v.object({
          qualityProfiles: v.object({
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of synced quality profiles'),
            ),
            status: v.pipe(
              v.string(),
              v.description('Sync status (idle, pending, in_progress, failed)'),
            ),
            lastSyncedAt: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Last successful sync timestamp'),
            ),
          }),
          delayProfiles: v.object({
            configured: v.pipe(
              v.boolean(),
              v.description('Whether this sync section has been configured'),
            ),
            status: v.pipe(
              v.string(),
              v.description('Sync status (idle, pending, in_progress, failed)'),
            ),
            lastSyncedAt: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Last successful sync timestamp'),
            ),
          }),
          mediaManagement: v.object({
            configured: v.pipe(
              v.boolean(),
              v.description('Whether this sync section has been configured'),
            ),
            status: v.pipe(
              v.string(),
              v.description('Sync status (idle, pending, in_progress, failed)'),
            ),
            lastSyncedAt: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Last successful sync timestamp'),
            ),
          }),
        }),
        drift: v.pipe(
          v.union([
            v.object({
              lastCheckedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When drift was last checked'),
              ),
              drifted: v.pipe(v.boolean(), v.description('Whether any section has drifted')),
              details: v.object({
                qualityProfiles: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of drifted quality profiles'),
                ),
                delayProfiles: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of drifted delay profiles'),
                ),
                mediaManagement: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of drifted media management configs'),
                ),
              }),
            }),
            v.null(),
          ]),
          v.description('Drift detection result (null until implemented)'),
        ),
      }),
    ),
    jobs: v.object({
      active: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of currently running jobs'),
      ),
      queued: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of queued jobs')),
      nextRunAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Earliest scheduled job run time'),
      ),
    }),
    backups: v.object({
      enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
      lastBackupAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp of last backup'),
      ),
    }),
    announcements: v.object({
      unread: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
        ),
      ),
    }),
  }),
})

export const getOpenapiJsonHandler = defineHandler({ response: v.object({}) })

export const getJobsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Job queue ID')),
    jobType: v.pipe(
      v.string(),
      v.description('Job type identifier (e.g. backup.create, arr.sync)'),
    ),
    status: v.pipe(
      v.picklist(['queued', 'running', 'success', 'failed', 'cancelled']),
      v.description('Current state of the job in the queue'),
    ),
    source: v.pipe(
      v.picklist(['manual', 'schedule', 'system']),
      v.description('How the job was triggered'),
    ),
    createdAt: v.pipe(v.string(), v.description('When the job was enqueued')),
    startedAt: v.pipe(
      v.nullable(v.string()),
      v.description('When execution started (null if still queued)'),
    ),
    finishedAt: v.pipe(
      v.nullable(v.string()),
      v.description('When execution finished (null if not yet complete)'),
    ),
    result: v.pipe(
      v.union([
        v.object({
          status: v.pipe(
            v.picklist(['success', 'failure', 'skipped', 'cancelled']),
            v.description('Outcome of the job execution'),
          ),
          output: v.pipe(
            v.nullable(v.string()),
            v.description('Human-readable output from the handler'),
          ),
          error: v.pipe(v.nullable(v.string()), v.description('Error message if the job failed')),
          durationMs: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Execution time in milliseconds'),
          ),
        }),
        v.null(),
      ]),
      v.description('Latest run result, or null if the job has not executed yet'),
    ),
  }),
})

export const getBackupsHandler = defineHandler({
  response: v.array(
    v.object({
      filename: v.pipe(
        v.string(),
        v.description('Backup archive filename'),
        v.metadata({ examples: ['backup-2026-03-15-100005.tar.gz'] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('File modification time (when the backup was created)'),
      ),
      size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
      sizeFormatted: v.pipe(
        v.string(),
        v.description('Human-readable file size'),
        v.metadata({ examples: ['12.34 MB'] }),
      ),
    }),
  ),
})

export const postBackupsHandler = defineHandler({
  response: v.object({
    jobId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.'),
    ),
  }),
})

export const getBackupsFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const deleteBackupsFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
  response: v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
})

export const postBackupsUploadHandler = defineHandler({
  form: v.object({
    file: v.pipe(v.file(), v.description('The `.tar.gz` backup archive to upload')),
  }),
  response: v.object({
    filename: v.pipe(v.string(), v.description('Stored filename (may differ from upload name)')),
    size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
    sizeFormatted: v.pipe(v.string(), v.description('Human-readable file size')),
  }),
})

export const getBackupsSettingsHandler = defineHandler({
  response: v.object({
    schedule: v.pipe(
      v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
      v.description('How often automatic backups run'),
    ),
    retentionDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
      v.description('Days to keep backups before cleanup deletes them'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
    includeDatabase: v.pipe(
      v.boolean(),
      v.description('Whether to include the database in backups'),
    ),
    compressionEnabled: v.pipe(v.boolean(), v.description('Whether backup compression is enabled')),
  }),
})

export const patchBackupsSettingsHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        schedule: v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
        retentionDays: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
        enabled: v.boolean(),
      }),
    ),
    v.description('All fields are optional. Only provided fields are updated.'),
  ),
  response: v.object({
    schedule: v.pipe(
      v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
      v.description('How often automatic backups run'),
    ),
    retentionDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
      v.description('Days to keep backups before cleanup deletes them'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
    includeDatabase: v.pipe(
      v.boolean(),
      v.description('Whether to include the database in backups'),
    ),
    compressionEnabled: v.pipe(v.boolean(), v.description('Whether backup compression is enabled')),
  }),
})

export const getAnnouncementsHandler = defineHandler({
  response: v.array(
    v.pipe(
      v.object({
        id: v.pipe(v.string(), v.description('ULID, immutable once published.')),
        title: v.string(),
        severity: v.pipe(
          v.picklist(['info', 'warning', 'critical']),
          v.description('Severity level. `critical` is reserved for genuine break-glass messages.'),
        ),
        publishedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ISO-8601 UTC. Drives sort order.'),
        ),
        expiresAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Null = no expiry.'),
        ),
        minVersion: v.pipe(
          v.nullable(v.string()),
          v.description('Minimum running version for this announcement to apply.'),
        ),
        maxVersion: v.pipe(
          v.nullable(v.string()),
          v.description('Maximum running version for this announcement to apply.'),
        ),
        link: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('Optional external "Read more" URL.'),
        ),
        readAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the announcement was opened in the app. Null = unread.'),
        ),
      }),
      v.description('Announcement without body. Returned by the list endpoint.'),
    ),
  ),
})

export const getAnnouncementsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.object({
      id: v.string(),
      title: v.string(),
      severity: v.pipe(
        v.picklist(['info', 'warning', 'critical']),
        v.description('Severity level. `critical` is reserved for genuine break-glass messages.'),
      ),
      publishedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      expiresAt: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      minVersion: v.nullable(v.string()),
      maxVersion: v.nullable(v.string()),
      link: v.nullable(v.pipe(v.string(), v.url())),
      readAt: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      body: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
        ),
      ),
    }),
    v.description('Announcement with the full markdown body. Returned by the detail endpoint.'),
  ),
})
