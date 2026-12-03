import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                version: v.pipe(v.string(), v.description('Application version')),
                uptime: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Server uptime in seconds'),
                ),
                timezone: v.pipe(
                  v.string(),
                  v.description('Server timezone (IANA, e.g. "America/New_York")'),
                ),
                databases: v.array(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Database instance ID'),
                    ),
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
                    syncStrategy: v.pipe(
                      v.picklist(['manual', 'auto']),
                      v.description('Sync strategy'),
                    ),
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
                    type: v.pipe(
                      v.picklist(['radarr', 'sonarr']),
                      v.description('Arr application type'),
                    ),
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
                          drifted: v.pipe(
                            v.boolean(),
                            v.description('Whether any section has drifted'),
                          ),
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
                  queued: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of queued jobs'),
                  ),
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
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether automatic backups are enabled'),
                  ),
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
            schema: resolver(
              v.object({
                error: v.pipe(
                  v.string(),
                  v.description('Error message'),
                  v.metadata({ examples: ['Unauthorized'] }),
                ),
              }),
            ),
          },
        },
      },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                error: v.pipe(
                  v.string(),
                  v.description('Error message'),
                  v.metadata({ examples: ['Unauthorized'] }),
                ),
              }),
            ),
            example: { error: 'API key does not have read access to System' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
