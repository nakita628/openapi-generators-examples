import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.array(
                  z
                    .object({
                      id: z.string().meta({ description: 'ULID, immutable once published.' }),
                      title: z.string(),
                      severity: z
                        .enum(['info', 'warning', 'critical'])
                        .meta({
                          description:
                            'Severity level. `critical` is reserved for genuine break-glass messages.',
                        }),
                      publishedAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'ISO-8601 UTC. Drives sort order.' }),
                      expiresAt: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({ description: 'Null = no expiry.' }),
                      minVersion: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Minimum running version for this announcement to apply.',
                        }),
                      maxVersion: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Maximum running version for this announcement to apply.',
                        }),
                      link: z
                        .url()
                        .nullable()
                        .meta({ description: 'Optional external "Read more" URL.' }),
                      readAt: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description:
                            'When the announcement was opened in the app. Null = unread.',
                        }),
                    })
                    .meta({
                      description: 'Announcement without body. Returned by the list endpoint.',
                    }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z
                  .object({
                    id: z.string(),
                    title: z.string(),
                    severity: z
                      .enum(['info', 'warning', 'critical'])
                      .meta({
                        description:
                          'Severity level. `critical` is reserved for genuine break-glass messages.',
                      }),
                    publishedAt: z.iso.datetime({ offset: true }),
                    expiresAt: z.iso.datetime({ offset: true }).nullable(),
                    minVersion: z.string().nullable(),
                    maxVersion: z.string().nullable(),
                    link: z.url().nullable(),
                    readAt: z.iso.datetime({ offset: true }).nullable(),
                    body: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
                      }),
                  })
                  .meta({
                    description:
                      'Announcement with the full markdown body. Returned by the detail endpoint.',
                  }),
              ),
            },
          },
        },
        '401': {
          description: 'Not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ description: 'Error message', examples: ['Unauthorized'] }),
                }),
              ),
              example: { error: 'Announcement not found' },
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
