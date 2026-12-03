import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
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
                ).array(),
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
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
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
                type({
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
                }).describe(
                  'Announcement with the full markdown body. Returned by the detail endpoint.',
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Unauthorized' },
            },
          },
        },
        '403': {
          description: 'API key does not have the required permission',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'API key does not have read access to Announcements' },
            },
          },
        },
        '404': {
          description: 'Announcement not found.',
          content: {
            'application/json': {
              schema: resolver(type({ error: type('string').describe('Error message') })),
              example: { error: 'Announcement not found' },
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
