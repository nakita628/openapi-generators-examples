import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure
    .output(
      type({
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
                configured: type('boolean').describe(
                  'Whether this sync section has been configured',
                ),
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
                configured: type('boolean').describe(
                  'Whether this sync section has been configured',
                ),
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
                  delayProfiles: type('number.integer').describe(
                    'Number of drifted delay profiles',
                  ),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
