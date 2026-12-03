import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  version: Type.String({ description: 'Application version' }),
                  uptime: Type.Integer({ description: 'Server uptime in seconds' }),
                  timezone: Type.String({
                    description: 'Server timezone (IANA, e.g. "America/New_York")',
                  }),
                  databases: Type.Array(
                    Type.Object({
                      id: Type.Integer({ description: 'Database instance ID' }),
                      name: Type.String({ description: 'Display name' }),
                      enabled: Type.Boolean({ description: 'Whether the database is active' }),
                      lastSyncedAt: Type.Union([
                        Type.String({
                          format: 'date-time',
                          description: 'Last successful sync check timestamp',
                        }),
                        Type.Null(),
                      ]),
                      syncStrategy: Type.Union([Type.Literal('manual'), Type.Literal('auto')], {
                        description: 'Sync strategy',
                      }),
                      counts: Type.Object({
                        customFormats: Type.Integer({ description: 'Number of custom formats' }),
                        qualityProfiles: Type.Integer({
                          description: 'Number of quality profiles',
                        }),
                        regularExpressions: Type.Integer({
                          description: 'Number of regular expressions',
                        }),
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
                            Type.String({
                              format: 'date-time',
                              description: 'Last successful sync timestamp',
                            }),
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
                            Type.String({
                              format: 'date-time',
                              description: 'Last successful sync timestamp',
                            }),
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
                            Type.String({
                              format: 'date-time',
                              description: 'Last successful sync timestamp',
                            }),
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
                            drifted: Type.Boolean({
                              description: 'Whether any section has drifted',
                            }),
                            details: Type.Object({
                              qualityProfiles: Type.Integer({
                                description: 'Number of drifted quality profiles',
                              }),
                              delayProfiles: Type.Integer({
                                description: 'Number of drifted delay profiles',
                              }),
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
                      Type.String({
                        format: 'date-time',
                        description: 'Earliest scheduled job run time',
                      }),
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
                }),
              ),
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
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
              ),
            ),
          },
        },
      },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
              ),
            ),
            example: { error: 'API key does not have read access to System' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
