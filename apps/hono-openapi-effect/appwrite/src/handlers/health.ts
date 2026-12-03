import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  HealthAntivirusSchema,
  HealthQueueSchema,
  HealthStatusSchema,
  HealthCertificateSchema,
  HealthTimeSchema,
} from '../components'

export const healthHandler = new Hono()
  .get(
    '/health',
    describeRoute({
      summary: 'Get HTTP',
      operationId: 'healthGet',
      tags: ['health'],
      description: 'Check the Appwrite HTTP server is up and responsive.',
      responses: {
        '200': {
          description: 'Health Status',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthStatusSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/anti-virus',
    describeRoute({
      summary: 'Get antivirus',
      operationId: 'healthGetAntivirus',
      tags: ['health'],
      description: 'Check the Appwrite Antivirus server is up and connection is successful.',
      responses: {
        '200': {
          description: 'Health Antivirus',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthAntivirusSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/cache',
    describeRoute({
      summary: 'Get cache',
      operationId: 'healthGetCache',
      tags: ['health'],
      description:
        'Check the Appwrite in-memory cache servers are up and connection is successful.',
      responses: {
        '200': {
          description: 'Health Status',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthStatusSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/certificate',
    describeRoute({
      summary: 'Get the SSL certificate for a domain',
      operationId: 'healthGetCertificate',
      tags: ['health'],
      description: 'Get the SSL certificate for a domain',
      responses: {
        '200': {
          description: 'Health Certificate',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthCertificateSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/db',
    describeRoute({
      summary: 'Get DB',
      operationId: 'healthGetDB',
      tags: ['health'],
      description: 'Check the Appwrite database servers are up and connection is successful.',
      responses: {
        '200': {
          description: 'Health Status',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthStatusSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/pubsub',
    describeRoute({
      summary: 'Get pubsub',
      operationId: 'healthGetPubSub',
      tags: ['health'],
      description: 'Check the Appwrite pub-sub servers are up and connection is successful.',
      responses: {
        '200': {
          description: 'Health Status',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthStatusSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/builds',
    describeRoute({
      summary: 'Get builds queue',
      operationId: 'healthGetQueueBuilds',
      tags: ['health'],
      description:
        'Get the number of builds that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/certificates',
    describeRoute({
      summary: 'Get certificates queue',
      operationId: 'healthGetQueueCertificates',
      tags: ['health'],
      description:
        'Get the number of certificates that are waiting to be issued against [Letsencrypt](https://letsencrypt.org/) in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/databases',
    describeRoute({
      summary: 'Get databases queue',
      operationId: 'healthGetQueueDatabases',
      tags: ['health'],
      description:
        'Get the number of database changes that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('database_db_main')),
          ),
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/deletes',
    describeRoute({
      summary: 'Get deletes queue',
      operationId: 'healthGetQueueDeletes',
      tags: ['health'],
      description:
        'Get the number of background destructive changes that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/failed/:name',
    describeRoute({
      summary: 'Get number of failed queue jobs',
      operationId: 'healthGetFailedJobs',
      tags: ['health'],
      description: 'Returns the amount of failed jobs in a given queue.\n',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.Literals([
            'v1-database',
            'v1-deletes',
            'v1-audits',
            'v1-mails',
            'v1-functions',
            'v1-stats-resources',
            'v1-stats-usage',
            'v1-webhooks',
            'v1-certificates',
            'v1-builds',
            'v1-messaging',
            'v1-migrations',
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/functions',
    describeRoute({
      summary: 'Get functions queue',
      operationId: 'healthGetQueueFunctions',
      tags: ['health'],
      description:
        'Get the number of function executions that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/logs',
    describeRoute({
      summary: 'Get logs queue',
      operationId: 'healthGetQueueLogs',
      tags: ['health'],
      description:
        'Get the number of logs that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/mails',
    describeRoute({
      summary: 'Get mails queue',
      operationId: 'healthGetQueueMails',
      tags: ['health'],
      description:
        'Get the number of mails that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/messaging',
    describeRoute({
      summary: 'Get messaging queue',
      operationId: 'healthGetQueueMessaging',
      tags: ['health'],
      description:
        'Get the number of messages that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/migrations',
    describeRoute({
      summary: 'Get migrations queue',
      operationId: 'healthGetQueueMigrations',
      tags: ['health'],
      description:
        'Get the number of migrations that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/stats-resources',
    describeRoute({
      summary: 'Get stats  resources queue',
      operationId: 'healthGetQueueStatsResources',
      tags: ['health'],
      description:
        'Get the number of metrics that are waiting to be processed in the Appwrite stats resources queue.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/stats-usage',
    describeRoute({
      summary: 'Get stats usage queue',
      operationId: 'healthGetQueueUsage',
      tags: ['health'],
      description:
        'Get the number of metrics that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/queue/webhooks',
    describeRoute({
      summary: 'Get webhooks queue',
      operationId: 'healthGetQueueWebhooks',
      tags: ['health'],
      description:
        'Get the number of webhooks that are waiting to be processed in the Appwrite internal queue server.',
      responses: {
        '200': {
          description: 'Health Queue',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/storage',
    describeRoute({
      summary: 'Get storage',
      operationId: 'healthGetStorage',
      tags: ['health'],
      description: 'Check the Appwrite storage device is up and connection is successful.',
      responses: {
        '200': {
          description: 'Health Status',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthStatusSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/storage/local',
    describeRoute({
      summary: 'Get local storage',
      operationId: 'healthGetStorageLocal',
      tags: ['health'],
      description: 'Check the Appwrite local storage device is up and connection is successful.',
      responses: {
        '200': {
          description: 'Health Status',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthStatusSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/time',
    describeRoute({
      summary: 'Get time',
      operationId: 'healthGetTime',
      tags: ['health'],
      description:
        'Check the Appwrite server time is synced with Google remote NTP server. We use this technology to smoothly handle leap seconds with no disruptive events. The [Network Time Protocol](https://en.wikipedia.org/wiki/Network_Time_Protocol) (NTP) is used by hundreds of millions of computers and devices to synchronize their clocks over the Internet. If your computer sets its own clock, it likely uses NTP.',
      responses: {
        '200': {
          description: 'Health Time',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthTimeSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
