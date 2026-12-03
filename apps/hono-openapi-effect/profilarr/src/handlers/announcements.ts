import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const announcementsHandler = new Hono()
  .get(
    '/announcements',
    describeRoute({
      operationId: 'listAnnouncements',
      summary: 'List Announcements',
      description:
        'Visible announcements only: withdrawn, expired, and version-incompatible\nentries are filtered out server-side. Bodies are not included; use the\ndetail endpoint to fetch one.\n',
      tags: ['Announcements'],
      responses: {
        '200': {
          description: 'Visible announcements, newest first.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({
                        description: 'ULID, immutable once published.',
                      }),
                      title: Schema.String,
                      severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
                        description:
                          'Severity level. `critical` is reserved for genuine break-glass messages.',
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
                      ).annotate({
                        description: 'When the announcement was opened in the app. Null = unread.',
                      }),
                    }).annotate({
                      description: 'Announcement without body. Returned by the list endpoint.',
                    }),
                  ),
                ),
              ),
              example: [
                {
                  id: '01HXYZ0000000000000000000A',
                  title: 'API v1 migration landing in 2.4',
                  severity: 'warning',
                  publishedAt: '2026-04-10T10:00:00Z',
                  expiresAt: null,
                  minVersion: '2.0.0',
                  maxVersion: null,
                  link: 'https://github.com/Dictionarry-Hub/profilarr/discussions/999',
                  readAt: null,
                },
              ],
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have read access to Announcements' },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/announcements/:id',
    describeRoute({
      operationId: 'getAnnouncement',
      summary: 'Get Announcement',
      description:
        'Returns the full announcement including its markdown body. The body\nis lazy-fetched from the bulletin repo on first call and cached\nlocally; subsequent calls read from cache.\n\n404 is returned for unknown ids and for ids that have not yet been\ningested by the fetch job (e.g. calling the API between a new\nbulletin PR merging and the next scheduled reconcile).\n',
      tags: ['Announcements'],
      responses: {
        '200': {
          description: 'Announcement detail with body.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    title: Schema.String,
                    severity: Schema.Literals(['info', 'warning', 'critical']).annotate({
                      description:
                        'Severity level. `critical` is reserved for genuine break-glass messages.',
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
                    link: Schema.NullOr(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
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
                    description:
                      'Announcement with the full markdown body. Returned by the detail endpoint.',
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'API key does not have read access to Announcements' },
            },
          },
        },
        '404': {
          description: 'Announcement not found.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String.annotate({
                      description: 'Error message',
                      jsonSchemaExamples: ['Unauthorized'],
                    }),
                  }),
                ),
              ),
              example: { error: 'Announcement not found' },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
