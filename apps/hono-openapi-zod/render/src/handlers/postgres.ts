import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(PostgresWithCursorSchema)) } },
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
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionSchema),
          )
          .exactOptional(),
        suspended: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['suspended', 'not_suspended'])),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeReplicas: z.stringbool().default(true).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PostgresDetailSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', PostgresPOSTInputSchema),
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
          content: { 'application/json': { schema: resolver(PostgresDetailSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ postgresId: z.string() })),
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
    validator('param', z.object({ postgresId: z.string() })),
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
          content: { 'application/json': { schema: resolver(PostgresDetailSchema) } },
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
    validator('param', z.object({ postgresId: z.string() })),
    validator('json', PostgresPATCHInputSchema),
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
          content: { 'application/json': { schema: resolver(PostgresConnectionInfoSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ postgresId: z.string() })),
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
                z.object({
                  recoveryStatus: z
                    .enum(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE'])
                    .meta({ description: 'Availability of point-in-time recovery.' }),
                  startsAt: z.iso.datetime({ offset: true }).exactOptional(),
                }),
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
    validator('param', z.object({ postgresId: z.string() })),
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
          content: { 'application/json': { schema: resolver(PostgresDetailSchema) } },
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
    validator('param', z.object({ postgresId: z.string() })),
    validator(
      'json',
      z.object({
        restoreName: z.string().meta({ description: 'Name of the new database.' }).exactOptional(),
        restoreTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The point in time to restore the database to. See `/recovery-info` for restore availability',
          })
          .exactOptional(),
        datadogApiKey: z
          .string()
          .meta({
            description:
              'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
          })
          .exactOptional(),
        datadogSite: z
          .string()
          .meta({
            description:
              'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
          })
          .exactOptional(),
        plan: z
          .string()
          .meta({
            description:
              'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
          })
          .exactOptional(),
        environmentId: z
          .string()
          .meta({
            description:
              'The environment to create the new database in. Defaults to the environment of the original database.',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ postgresId: z.string() })),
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
    validator('param', z.object({ postgresId: z.string() })),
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
    validator('param', z.object({ postgresId: z.string() })),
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
    validator('param', z.object({ postgresId: z.string() })),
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
                z.array(
                  z.object({
                    id: z.string(),
                    createdAt: z.iso.datetime({ offset: true }),
                    url: z
                      .string()
                      .meta({ description: 'URL to download the Postgres export' })
                      .exactOptional(),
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
    validator('param', z.object({ postgresId: z.string() })),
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
    validator('param', z.object({ postgresId: z.string() })),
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
                z.array(
                  z.object({
                    username: z.string().exactOptional(),
                    default: z.boolean().exactOptional(),
                    createdAt: z.string().exactOptional(),
                    openConnections: z.int().exactOptional(),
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
    validator('param', z.object({ postgresId: z.string() })),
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
    validator('param', z.object({ postgresId: z.string() })),
    validator(
      'json',
      z.object({ username: z.string().meta({ description: 'Name of the new user.' }) }),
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
    validator('param', z.object({ postgresId: z.string(), username: z.string() })),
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
                z.object({
                  processes: z.array(
                    z
                      .object({
                        pid: z.int().exactOptional(),
                        databaseName: z.string().exactOptional(),
                        username: z.string().exactOptional(),
                        applicationName: z.string().exactOptional(),
                        clientAddr: z.string().exactOptional(),
                        backendStart: z.iso.datetime({ offset: true }).exactOptional(),
                        queryStart: z.iso.datetime({ offset: true }).exactOptional(),
                        state: z.string().exactOptional(),
                        waitEvent: z.string().exactOptional(),
                        waitEventType: z.string().exactOptional(),
                        query: z.string().exactOptional(),
                        duration: z
                          .number()
                          .meta({ description: 'Duration of the query, in seconds.' })
                          .exactOptional(),
                        isLeader: z
                          .boolean()
                          .meta({
                            description:
                              'Whether this process is running against the primary instance of a highly available database.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'A single live process from pg_stat_activity.' }),
                  ),
                }),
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
    validator('param', z.object({ postgresId: z.string() })),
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
                z.object({
                  topQueries: z.array(
                    z
                      .object({
                        queryId: z.string().exactOptional(),
                        query: z.string().exactOptional(),
                        calls: z.int().exactOptional(),
                        totalTimeMs: z.number().exactOptional(),
                        minTimeMs: z.number().exactOptional(),
                        maxTimeMs: z.number().exactOptional(),
                        meanTimeMs: z.number().exactOptional(),
                        stddevTimeMs: z.number().exactOptional(),
                        rows: z.int().exactOptional(),
                        sharedBlocksHit: z.int().exactOptional(),
                        sharedBlocksRead: z.int().exactOptional(),
                        sharedBlocksDirtied: z.int().exactOptional(),
                        sharedBlocksWritten: z.int().exactOptional(),
                        localBlocksHit: z.int().exactOptional(),
                        localBlocksRead: z.int().exactOptional(),
                        localBlocksDirtied: z.int().exactOptional(),
                        localBlocksWritten: z.int().exactOptional(),
                        tempBlocksRead: z.int().exactOptional(),
                        tempBlocksWritten: z.int().exactOptional(),
                      })
                      .meta({ description: 'A single query from pg_stat_statements.' }),
                  ),
                }),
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
    validator('param', z.object({ postgresId: z.string() })),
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
                z.object({
                  sizes: z.array(
                    z
                      .object({
                        Database: z.string().exactOptional(),
                        Schema: z.string().exactOptional(),
                        Table: z.string().exactOptional(),
                        Index: z.string().exactOptional(),
                        Bytes: z.int().exactOptional(),
                      })
                      .meta({ description: 'The size of an index, table, or database.' }),
                  ),
                }),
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
    validator('param', z.object({ postgresId: z.string() })),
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
                z.object({
                  tableScans: z.array(
                    z
                      .object({
                        Database: z.string().exactOptional(),
                        Schema: z.string().exactOptional(),
                        Table: z.string().exactOptional(),
                        Scans: z.int().exactOptional(),
                      })
                      .meta({
                        description: 'The number of sequential scans performed against a table.',
                      }),
                  ),
                }),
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
    validator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
