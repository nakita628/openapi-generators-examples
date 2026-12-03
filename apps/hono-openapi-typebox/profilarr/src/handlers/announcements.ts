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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.String({ description: 'ULID, immutable once published.' }),
                        title: Type.String(),
                        severity: Type.Union(
                          [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
                          {
                            description:
                              'Severity level. `critical` is reserved for genuine break-glass messages.',
                          },
                        ),
                        publishedAt: Type.String({
                          format: 'date-time',
                          description: 'ISO-8601 UTC. Drives sort order.',
                        }),
                        expiresAt: Type.Union([
                          Type.String({ format: 'date-time', description: 'Null = no expiry.' }),
                          Type.Null(),
                        ]),
                        minVersion: Type.Union([
                          Type.String({
                            description: 'Minimum running version for this announcement to apply.',
                          }),
                          Type.Null(),
                        ]),
                        maxVersion: Type.Union([
                          Type.String({
                            description: 'Maximum running version for this announcement to apply.',
                          }),
                          Type.Null(),
                        ]),
                        link: Type.Union([
                          Type.String({
                            format: 'uri',
                            description: 'Optional external "Read more" URL.',
                          }),
                          Type.Null(),
                        ]),
                        readAt: Type.Union([
                          Type.String({
                            format: 'date-time',
                            description:
                              'When the announcement was opened in the app. Null = unread.',
                          }),
                          Type.Null(),
                        ]),
                      },
                      { description: 'Announcement without body. Returned by the list endpoint.' },
                    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      title: Type.String(),
                      severity: Type.Union(
                        [Type.Literal('info'), Type.Literal('warning'), Type.Literal('critical')],
                        {
                          description:
                            'Severity level. `critical` is reserved for genuine break-glass messages.',
                        },
                      ),
                      publishedAt: Type.String({ format: 'date-time' }),
                      expiresAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      minVersion: Type.Union([Type.String(), Type.Null()]),
                      maxVersion: Type.Union([Type.String(), Type.Null()]),
                      link: Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                      readAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      body: Type.Union([
                        Type.String({
                          description:
                            'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
                        }),
                        Type.Null(),
                      ]),
                    },
                    {
                      description:
                        'Announcement with the full markdown body. Returned by the detail endpoint.',
                    },
                  ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.String({
                      description: 'Error message',
                      examples: ['Unauthorized'],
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
