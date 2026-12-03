import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HealthAntivirusSchema,
  HealthQueueSchema,
  HealthStatusSchema,
  HealthCertificateSchema,
  HealthTimeSchema,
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthStatusSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthAntivirusSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthStatusSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthCertificateSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ domain: Type.Optional(Type.String()) }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthStatusSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthStatusSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ default: 'database_db_main' })),
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Union([
            Type.Literal('v1-database'),
            Type.Literal('v1-deletes'),
            Type.Literal('v1-audits'),
            Type.Literal('v1-mails'),
            Type.Literal('v1-functions'),
            Type.Literal('v1-stats-resources'),
            Type.Literal('v1-stats-usage'),
            Type.Literal('v1-webhooks'),
            Type.Literal('v1-certificates'),
            Type.Literal('v1-builds'),
            Type.Literal('v1-messaging'),
            Type.Literal('v1-migrations'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthQueueSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthStatusSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthStatusSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(HealthTimeSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
