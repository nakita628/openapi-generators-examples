import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(PostgresWithCursorSchema)) } },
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
      v.object({
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionSchema),
          ),
        ),
        suspended: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['suspended', 'not_suspended'])),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includeReplicas: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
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
                v.object({
                  recoveryStatus: v.pipe(
                    v.picklist(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE']),
                    v.description('Availability of point-in-time recovery.'),
                  ),
                  startsAt: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          restoreName: v.pipe(v.string(), v.description('Name of the new database.')),
          restoreTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The point in time to restore the database to. See `/recovery-info` for restore availability',
            ),
          ),
          datadogApiKey: v.pipe(
            v.string(),
            v.description(
              'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
            ),
          ),
          datadogSite: v.pipe(
            v.string(),
            v.description(
              'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
            ),
          ),
          plan: v.pipe(
            v.string(),
            v.description(
              'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
            ),
          ),
          environmentId: v.pipe(
            v.string(),
            v.description(
              'The environment to create the new database in. Defaults to the environment of the original database.',
            ),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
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
                v.array(
                  v.object({
                    id: v.string(),
                    createdAt: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    url: v.optional(
                      v.pipe(v.string(), v.description('URL to download the Postgres export')),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      username: v.string(),
                      default: v.boolean(),
                      createdAt: v.string(),
                      openConnections: v.pipe(v.number(), v.integer()),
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
    validator('param', v.object({ postgresId: v.string() })),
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
    validator('param', v.object({ postgresId: v.string() })),
    validator(
      'json',
      v.object({ username: v.pipe(v.string(), v.description('Name of the new user.')) }),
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
    validator('param', v.object({ postgresId: v.string(), username: v.string() })),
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
                v.object({
                  processes: v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          pid: v.pipe(v.number(), v.integer()),
                          databaseName: v.string(),
                          username: v.string(),
                          applicationName: v.string(),
                          clientAddr: v.string(),
                          backendStart: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          queryStart: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          state: v.string(),
                          waitEvent: v.string(),
                          waitEventType: v.string(),
                          query: v.string(),
                          duration: v.pipe(
                            v.number(),
                            v.description('Duration of the query, in seconds.'),
                          ),
                          isLeader: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether this process is running against the primary instance of a highly available database.',
                            ),
                          ),
                        }),
                      ),
                      v.description('A single live process from pg_stat_activity.'),
                    ),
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
    validator('param', v.object({ postgresId: v.string() })),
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
                v.object({
                  topQueries: v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          queryId: v.string(),
                          query: v.string(),
                          calls: v.pipe(v.number(), v.integer()),
                          totalTimeMs: v.number(),
                          minTimeMs: v.number(),
                          maxTimeMs: v.number(),
                          meanTimeMs: v.number(),
                          stddevTimeMs: v.number(),
                          rows: v.pipe(v.number(), v.integer()),
                          sharedBlocksHit: v.pipe(v.number(), v.integer()),
                          sharedBlocksRead: v.pipe(v.number(), v.integer()),
                          sharedBlocksDirtied: v.pipe(v.number(), v.integer()),
                          sharedBlocksWritten: v.pipe(v.number(), v.integer()),
                          localBlocksHit: v.pipe(v.number(), v.integer()),
                          localBlocksRead: v.pipe(v.number(), v.integer()),
                          localBlocksDirtied: v.pipe(v.number(), v.integer()),
                          localBlocksWritten: v.pipe(v.number(), v.integer()),
                          tempBlocksRead: v.pipe(v.number(), v.integer()),
                          tempBlocksWritten: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                      v.description('A single query from pg_stat_statements.'),
                    ),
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
    validator('param', v.object({ postgresId: v.string() })),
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
                v.object({
                  sizes: v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          Database: v.string(),
                          Schema: v.string(),
                          Table: v.string(),
                          Index: v.string(),
                          Bytes: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                      v.description('The size of an index, table, or database.'),
                    ),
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
    validator('param', v.object({ postgresId: v.string() })),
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
                v.object({
                  tableScans: v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          Database: v.string(),
                          Schema: v.string(),
                          Table: v.string(),
                          Scans: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                      v.description('The number of sequential scans performed against a table.'),
                    ),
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
    validator('param', v.object({ postgresId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
