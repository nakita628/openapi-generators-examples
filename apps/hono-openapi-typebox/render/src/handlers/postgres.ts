import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RegionSchema,
  PostgresPOSTInputSchema,
  PostgresPATCHInputSchema,
  PostgresConnectionInfoSchema,
  PostgresWithCursorSchema,
  PostgresDetailSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _409ConflictResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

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

export const postgresHandler = new Hono()
  .get(
    '/postgres',
    describeRoute({
      tags: ['Postgres'],
      summary: 'List Postgres instances',
      description:
        'List Postgres instances matching the provided filters. If no filters are provided, all Postgres instances are returned.\n',
      operationId: 'list-postgres',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PostgresWithCursorSchema))),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.Array(Type.String())),
          region: Type.Optional(Type.Array(RegionSchema)),
          suspended: Type.Optional(
            Type.Array(Type.Union([Type.Literal('suspended'), Type.Literal('not_suspended')])),
          ),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          ownerId: Type.Optional(Type.Array(Type.String())),
          environmentId: Type.Optional(Type.Array(Type.String())),
          includeReplicas: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres',
    describeRoute({
      tags: ['Postgres'],
      summary: 'Create Postgres instance',
      description: 'Create a new Postgres instance.\n',
      operationId: 'create-postgres',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PostgresDetailSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', toStandardSchemaV1(PostgresPOSTInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId',
    describeRoute({
      tags: ['Postgres'],
      summary: 'Retrieve Postgres instance',
      description: 'Retrieve a Postgres instance by ID.\n',
      operationId: 'retrieve-postgres',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PostgresDetailSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId',
    describeRoute({
      tags: ['Postgres'],
      summary: 'Delete Postgres instance',
      description:
        'Delete a Postgres instance by ID. This operation is irreversible, and\nall data will be lost.\n',
      operationId: 'delete-postgres',
      responses: {
        '204': { description: 'Postgres instance deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/postgres/:postgresId',
    describeRoute({
      tags: ['Postgres'],
      summary: 'Update Postgres instance',
      description: 'Update a Postgres instance by ID.\n',
      operationId: 'update-postgres',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PostgresDetailSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    validator('json', toStandardSchemaV1(PostgresPATCHInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/connection-info',
    describeRoute({
      tags: ['Postgres'],
      summary: 'Retrieve Postgres connection info',
      description:
        'Retrieve connection info for a Postgres instance by ID. Connection info includes sensitive information.\n',
      operationId: 'retrieve-postgres-connection-info',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PostgresConnectionInfoSchema)),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/recovery',
    describeRoute({
      tags: ['Postgres'],
      summary: 'Retrieve point-in-time recovery status',
      description:
        'Retrieve information on the availability of Postgres point-in-time recovery for a Postgres instance by ID.\n',
      operationId: 'retrieve-postgres-recovery-info',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    recoveryStatus: Type.Union(
                      [
                        Type.Literal('AVAILABLE'),
                        Type.Literal('BACKUP_NOT_READY'),
                        Type.Literal('NOT_AVAILABLE'),
                      ],
                      { description: 'Availability of point-in-time recovery.' },
                    ),
                    startsAt: Type.Optional(Type.String({ format: 'date-time' })),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/recovery',
    describeRoute({
      tags: ['Postgres'],
      summary: 'Trigger point-in-time recovery',
      description:
        'Trigger [point-in-time recovery](https://render.com/docs/postgresql-backups) on the Postgres instance with the provided ID.\n',
      operationId: 'recover-postgres',
      responses: {
        '200': {
          description: 'Recovery initiated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PostgresDetailSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          restoreName: Type.Optional(Type.String({ description: 'Name of the new database.' })),
          restoreTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'The point in time to restore the database to. See `/recovery-info` for restore availability',
            }),
          ),
          datadogApiKey: Type.Optional(
            Type.String({
              description:
                'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
            }),
          ),
          datadogSite: Type.Optional(
            Type.String({
              description:
                'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
            }),
          ),
          plan: Type.Optional(
            Type.String({
              description:
                'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
            }),
          ),
          environmentId: Type.Optional(
            Type.String({
              description:
                'The environment to create the new database in. Defaults to the environment of the original database.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/suspend',
    describeRoute({
      summary: 'Suspend Postgres instance',
      description: 'Suspend a Postgres instance by ID.\n',
      operationId: 'suspend-postgres',
      tags: ['Postgres'],
      responses: {
        '202': { description: 'Service suspended successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/resume',
    describeRoute({
      summary: 'Resume Postgres instance',
      description: 'Resume a Postgres instance by ID.\n',
      operationId: 'resume-postgres',
      tags: ['Postgres'],
      responses: {
        '202': { description: 'Service resumed successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/restart',
    describeRoute({
      summary: 'Restart Postgres instance',
      description: 'Restart a Postgres instance by ID.\n',
      operationId: 'restart-postgres',
      tags: ['Postgres'],
      responses: {
        '202': { description: 'Service restarted successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/failover',
    describeRoute({
      summary: 'Failover Postgres instance',
      description:
        'Failover a [highly available Postgres](https://render.com/docs/postgresql-high-availability) instance.\n',
      operationId: 'failover-postgres',
      tags: ['Postgres'],
      responses: {
        '202': { description: 'Service failed over successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/export',
    describeRoute({
      summary: 'List Postgres exports',
      description:
        'List [exports](https://render.com/docs/postgresql-backups#logical-backups) for a Postgres instance by ID. Returns a URL to download the export.\n',
      operationId: 'list-postgres-export',
      tags: ['Postgres'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.String(),
                      createdAt: Type.String({ format: 'date-time' }),
                      url: Type.Optional(
                        Type.String({ description: 'URL to download the Postgres export' }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/export',
    describeRoute({
      summary: 'Create Postgres export',
      description:
        'Create an [export](https://render.com/docs/postgresql-backups#logical-backups) of a Postgres instance by ID.\n',
      operationId: 'create-postgres-export',
      tags: ['Postgres'],
      responses: {
        '202': { description: 'Export started successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/credentials',
    describeRoute({
      summary: 'List PostgreSQL Users',
      description: 'List PostgreSQL users for the Render Postgres instance with the provided ID.\n',
      operationId: 'list-postgres-users',
      tags: ['Postgres'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      username: Type.Optional(Type.String()),
                      default: Type.Optional(Type.Boolean()),
                      createdAt: Type.Optional(Type.String()),
                      openConnections: Type.Optional(Type.Integer()),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/credentials',
    describeRoute({
      summary: 'Create PostgreSQL User',
      description:
        'Create a new PostgreSQL user for the Render Postgres instance with the provided ID. This becomes the database\'s new "default" user.\n',
      operationId: 'create-postgres-user',
      tags: ['Postgres'],
      responses: {
        '202': { description: 'PostgreSQL user created successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ username: Type.String({ description: 'Name of the new user.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId/credentials/:username',
    describeRoute({
      summary: 'Delete PostgreSQL User',
      description:
        'Delete a PostgreSQL user from the Render Postgres instance with the provided ID.\n',
      operationId: 'delete-postgres-user',
      tags: ['Postgres'],
      responses: {
        '200': { description: 'PostgreSQL user deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ postgresId: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/processes',
    describeRoute({
      summary: 'List live queries',
      description:
        'List currently running queries (from `pg_stat_activity`) on a Postgres instance by ID.\n',
      operationId: 'list-postgres-processes',
      tags: ['Postgres'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    processes: Type.Array(
                      Type.Object(
                        {
                          pid: Type.Optional(Type.Integer()),
                          databaseName: Type.Optional(Type.String()),
                          username: Type.Optional(Type.String()),
                          applicationName: Type.Optional(Type.String()),
                          clientAddr: Type.Optional(Type.String()),
                          backendStart: Type.Optional(Type.String({ format: 'date-time' })),
                          queryStart: Type.Optional(Type.String({ format: 'date-time' })),
                          state: Type.Optional(Type.String()),
                          waitEvent: Type.Optional(Type.String()),
                          waitEventType: Type.Optional(Type.String()),
                          query: Type.Optional(Type.String()),
                          duration: Type.Optional(
                            Type.Number({ description: 'Duration of the query, in seconds.' }),
                          ),
                          isLeader: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether this process is running against the primary instance of a highly available database.',
                            }),
                          ),
                        },
                        { description: 'A single live process from pg_stat_activity.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/top-queries',
    describeRoute({
      summary: 'List top queries',
      description:
        'List the top 50 queries by total execution time (from `pg_stat_statements`) on a Postgres instance by ID.\n',
      operationId: 'list-postgres-top-queries',
      tags: ['Postgres'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    topQueries: Type.Array(
                      Type.Object(
                        {
                          queryId: Type.Optional(Type.String()),
                          query: Type.Optional(Type.String()),
                          calls: Type.Optional(Type.Integer()),
                          totalTimeMs: Type.Optional(Type.Number()),
                          minTimeMs: Type.Optional(Type.Number()),
                          maxTimeMs: Type.Optional(Type.Number()),
                          meanTimeMs: Type.Optional(Type.Number()),
                          stddevTimeMs: Type.Optional(Type.Number()),
                          rows: Type.Optional(Type.Integer()),
                          sharedBlocksHit: Type.Optional(Type.Integer()),
                          sharedBlocksRead: Type.Optional(Type.Integer()),
                          sharedBlocksDirtied: Type.Optional(Type.Integer()),
                          sharedBlocksWritten: Type.Optional(Type.Integer()),
                          localBlocksHit: Type.Optional(Type.Integer()),
                          localBlocksRead: Type.Optional(Type.Integer()),
                          localBlocksDirtied: Type.Optional(Type.Integer()),
                          localBlocksWritten: Type.Optional(Type.Integer()),
                          tempBlocksRead: Type.Optional(Type.Integer()),
                          tempBlocksWritten: Type.Optional(Type.Integer()),
                        },
                        { description: 'A single query from pg_stat_statements.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/sizes',
    describeRoute({
      summary: 'List database, table, and index sizes',
      description:
        'List the sizes of databases, tables, and indexes on a Postgres instance by ID.\n',
      operationId: 'list-postgres-sizes',
      tags: ['Postgres'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sizes: Type.Array(
                      Type.Object(
                        {
                          Database: Type.Optional(Type.String()),
                          Schema: Type.Optional(Type.String()),
                          Table: Type.Optional(Type.String()),
                          Index: Type.Optional(Type.String()),
                          Bytes: Type.Optional(Type.Integer()),
                        },
                        { description: 'The size of an index, table, or database.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/table-scans',
    describeRoute({
      summary: 'List table scans',
      description:
        'List the number of sequential scans performed against each table on a Postgres instance by ID.\n',
      operationId: 'list-postgres-table-scans',
      tags: ['Postgres'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    tableScans: Type.Array(
                      Type.Object(
                        {
                          Database: Type.Optional(Type.String()),
                          Schema: Type.Optional(Type.String()),
                          Table: Type.Optional(Type.String()),
                          Scans: Type.Optional(Type.Integer()),
                        },
                        {
                          description: 'The number of sequential scans performed against a table.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ postgresId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
