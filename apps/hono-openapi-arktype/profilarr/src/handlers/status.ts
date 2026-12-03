import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    operationId: 'getStatus',
    summary: 'System Status',
    description:
      'Single-call overview designed for dashboard integrations (e.g. Homepage).\nThe `drift` field on each arr is reserved for future use and always null.\n',
    tags: ['System'],
    responses: {
      '200': {
        description: 'System status',
        content: {
          'application/json': {
            schema: resolver(
              type({
                version: type('string').describe('Application version'),
                uptime: type('number.integer').describe('Server uptime in seconds'),
                timezone: type('string').describe(
                  'Server timezone (IANA, e.g. "America/New_York")',
                ),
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
                      qualityProfiles: type('number.integer').describe(
                        'Number of quality profiles',
                      ),
                      regularExpressions: type('number.integer').describe(
                        'Number of regular expressions',
                      ),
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
                        status: type('string').describe(
                          'Sync status (idle, pending, in_progress, failed)',
                        ),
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
                        status: type('string').describe(
                          'Sync status (idle, pending, in_progress, failed)',
                        ),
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
                        status: type('string').describe(
                          'Sync status (idle, pending, in_progress, failed)',
                        ),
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
            ),
            example: {
              version: '2.0.0',
              uptime: 86400,
              timezone: 'America/New_York',
              databases: [
                {
                  id: 1,
                  name: 'Dictionarry',
                  enabled: true,
                  lastSyncedAt: '2026-04-09T12:00:00Z',
                  syncStrategy: 'auto',
                  counts: {
                    customFormats: 52,
                    qualityProfiles: 3,
                    regularExpressions: 120,
                    delayProfiles: 1,
                  },
                },
              ],
              arrs: [
                {
                  id: 1,
                  name: 'Radarr',
                  type: 'radarr',
                  enabled: true,
                  sync: {
                    qualityProfiles: {
                      count: 2,
                      status: 'idle',
                      lastSyncedAt: '2026-04-09T12:00:00Z',
                    },
                    delayProfiles: {
                      configured: true,
                      status: 'idle',
                      lastSyncedAt: '2026-04-09T12:00:00Z',
                    },
                    mediaManagement: {
                      configured: true,
                      status: 'idle',
                      lastSyncedAt: '2026-04-09T12:00:00Z',
                    },
                  },
                  drift: null,
                },
              ],
              jobs: { active: 0, queued: 2, nextRunAt: '2026-04-09T13:00:00Z' },
              backups: { enabled: true, lastBackupAt: '2026-04-09T00:00:00Z' },
              announcements: { unread: 2 },
            },
          },
        },
      },
      '401': {
        description: 'Not authenticated',
        content: {
          'application/json': {
            schema: resolver(type({ error: type('string').describe('Error message') })),
          },
        },
      },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(type({ error: type('string').describe('Error message') })),
            example: { error: 'API key does not have read access to System' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
