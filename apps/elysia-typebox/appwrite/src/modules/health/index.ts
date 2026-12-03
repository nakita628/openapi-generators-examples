import { Elysia } from 'elysia'
import {
  HealthAntivirusSchema,
  HealthCertificateSchema,
  HealthQueueSchema,
  HealthStatusSchema,
  HealthTimeSchema,
} from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({
    HealthAntivirus: HealthAntivirusSchema,
    HealthCertificate: HealthCertificateSchema,
    HealthQueue: HealthQueueSchema,
    HealthStatus: HealthStatusSchema,
    HealthTime: HealthTimeSchema,
  })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthStatus' },
    detail: {
      tags: ['health'],
      summary: 'Get HTTP',
      description: 'Check the Appwrite HTTP server is up and responsive.',
      operationId: 'healthGet',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/anti-virus', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthAntivirus' },
    detail: {
      tags: ['health'],
      summary: 'Get antivirus',
      description: 'Check the Appwrite Antivirus server is up and connection is successful.',
      operationId: 'healthGetAntivirus',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/cache', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthStatus' },
    detail: {
      tags: ['health'],
      summary: 'Get cache',
      description:
        'Check the Appwrite in-memory cache servers are up and connection is successful.',
      operationId: 'healthGetCache',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/certificate', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetCertificateQuery,
    response: { 200: 'HealthCertificate' },
    detail: {
      tags: ['health'],
      summary: 'Get the SSL certificate for a domain',
      description: 'Get the SSL certificate for a domain',
      operationId: 'healthGetCertificate',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/db', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthStatus' },
    detail: {
      tags: ['health'],
      summary: 'Get DB',
      description: 'Check the Appwrite database servers are up and connection is successful.',
      operationId: 'healthGetDB',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/pubsub', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthStatus' },
    detail: {
      tags: ['health'],
      summary: 'Get pubsub',
      description: 'Check the Appwrite pub-sub servers are up and connection is successful.',
      operationId: 'healthGetPubSub',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/builds', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueBuildsQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get builds queue',
      description:
        'Get the number of builds that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueBuilds',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/certificates', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueCertificatesQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get certificates queue',
      description:
        'Get the number of certificates that are waiting to be issued against [Letsencrypt](https://letsencrypt.org/) in the Appwrite internal queue server.',
      operationId: 'healthGetQueueCertificates',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/databases', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueDatabasesQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get databases queue',
      description:
        'Get the number of database changes that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueDatabases',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/deletes', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueDeletesQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get deletes queue',
      description:
        'Get the number of background destructive changes that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueDeletes',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/failed/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HealthModel.healthGetFailedJobsParams,
    query: HealthModel.healthGetFailedJobsQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get number of failed queue jobs',
      description: 'Returns the amount of failed jobs in a given queue.\n',
      operationId: 'healthGetFailedJobs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/functions', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueFunctionsQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get functions queue',
      description:
        'Get the number of function executions that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueFunctions',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueLogsQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get logs queue',
      description:
        'Get the number of logs that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueLogs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/mails', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueMailsQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get mails queue',
      description:
        'Get the number of mails that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueMails',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/messaging', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueMessagingQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get messaging queue',
      description:
        'Get the number of messages that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueMessaging',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/migrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueMigrationsQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get migrations queue',
      description:
        'Get the number of migrations that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueMigrations',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/stats-resources', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueStatsResourcesQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get stats  resources queue',
      description:
        'Get the number of metrics that are waiting to be processed in the Appwrite stats resources queue.',
      operationId: 'healthGetQueueStatsResources',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/stats-usage', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueUsageQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get stats usage queue',
      description:
        'Get the number of metrics that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueUsage',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/queue/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: HealthModel.healthGetQueueWebhooksQuery,
    response: { 200: 'HealthQueue' },
    detail: {
      tags: ['health'],
      summary: 'Get webhooks queue',
      description:
        'Get the number of webhooks that are waiting to be processed in the Appwrite internal queue server.',
      operationId: 'healthGetQueueWebhooks',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/storage', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthStatus' },
    detail: {
      tags: ['health'],
      summary: 'Get storage',
      description: 'Check the Appwrite storage device is up and connection is successful.',
      operationId: 'healthGetStorage',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/storage/local', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthStatus' },
    detail: {
      tags: ['health'],
      summary: 'Get local storage',
      description: 'Check the Appwrite local storage device is up and connection is successful.',
      operationId: 'healthGetStorageLocal',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/health/time', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthTime' },
    detail: {
      tags: ['health'],
      summary: 'Get time',
      description:
        'Check the Appwrite server time is synced with Google remote NTP server. We use this technology to smoothly handle leap seconds with no disruptive events. The [Network Time Protocol](https://en.wikipedia.org/wiki/Network_Time_Protocol) (NTP) is used by hundreds of millions of computers and devices to synchronize their clocks over the Internet. If your computer sets its own clock, it likely uses NTP.',
      operationId: 'healthGetTime',
      security: [{ Project: [], Key: [] }],
    },
  })
