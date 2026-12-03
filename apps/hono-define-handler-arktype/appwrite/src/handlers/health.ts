import { Hono } from 'hono'
import {
  getHealthHandler,
  getHealthAntiVirusHandler,
  getHealthCacheHandler,
  getHealthCertificateHandler,
  getHealthDbHandler,
  getHealthPubsubHandler,
  getHealthQueueBuildsHandler,
  getHealthQueueCertificatesHandler,
  getHealthQueueDatabasesHandler,
  getHealthQueueDeletesHandler,
  getHealthQueueFailedNameHandler,
  getHealthQueueFunctionsHandler,
  getHealthQueueLogsHandler,
  getHealthQueueMailsHandler,
  getHealthQueueMessagingHandler,
  getHealthQueueMigrationsHandler,
  getHealthQueueStatsResourcesHandler,
  getHealthQueueStatsUsageHandler,
  getHealthQueueWebhooksHandler,
  getHealthStorageHandler,
  getHealthStorageLocalHandler,
  getHealthTimeHandler,
} from '../routes'

export const healthHandler = new Hono()
  .get(
    '/health',
    getHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/anti-virus',
    getHealthAntiVirusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/cache',
    getHealthCacheHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/certificate',
    getHealthCertificateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/db',
    getHealthDbHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/pubsub',
    getHealthPubsubHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/builds',
    getHealthQueueBuildsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/certificates',
    getHealthQueueCertificatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/databases',
    getHealthQueueDatabasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/deletes',
    getHealthQueueDeletesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/failed/:name',
    getHealthQueueFailedNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/functions',
    getHealthQueueFunctionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/logs',
    getHealthQueueLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/mails',
    getHealthQueueMailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/messaging',
    getHealthQueueMessagingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/migrations',
    getHealthQueueMigrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/stats-resources',
    getHealthQueueStatsResourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/stats-usage',
    getHealthQueueStatsUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/queue/webhooks',
    getHealthQueueWebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/storage',
    getHealthStorageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/storage/local',
    getHealthStorageLocalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/health/time',
    getHealthTimeHandler(async (c) => { throw new Error('Not implemented') }),
  )
