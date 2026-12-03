import { Hono } from 'hono'
import {
  getWebhooksJournalJournalLocal202609BatchEarliestCountHandler,
  getWebhooksJournalJournalLocal202609BatchLatestCountHandler,
  postWebhooksJournalJournalLocal202609BatchReadHandler,
  getWebhooksJournalJournalLocal202609BatchOffsetNextCountHandler,
  getWebhooksJournalJournalLocal202609EarliestHandler,
  getWebhooksJournalJournalLocal202609LatestHandler,
  getWebhooksJournalJournalLocal202609OffsetOffsetNextHandler,
  getWebhooksJournalJournalLocal202609StatusStatusIdHandler,
  getWebhooksJournalJournal202609BatchEarliestCountHandler,
  getWebhooksJournalJournal202609BatchLatestCountHandler,
  postWebhooksJournalJournal202609BatchReadHandler,
  getWebhooksJournalJournal202609BatchOffsetNextCountHandler,
  getWebhooksJournalJournal202609EarliestHandler,
  getWebhooksJournalJournal202609LatestHandler,
  getWebhooksJournalJournal202609OffsetOffsetNextHandler,
  getWebhooksJournalJournal202609StatusStatusIdHandler,
  postWebhooksJournalSnapshots202609CrmHandler,
  getWebhooksJournalSubscriptions202609Handler,
  postWebhooksJournalSubscriptions202609Handler,
  postWebhooksJournalSubscriptions202609FiltersHandler,
  getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdHandler,
  getWebhooksJournalSubscriptions202609FiltersFilterIdHandler,
  deleteWebhooksJournalSubscriptions202609FiltersFilterIdHandler,
  deleteWebhooksJournalSubscriptions202609PortalsPortalIdHandler,
  getWebhooksJournalSubscriptions202609SubscriptionIdHandler,
  deleteWebhooksJournalSubscriptions202609SubscriptionIdHandler,
} from '../routes'

export const webhooksJournalHandler = new Hono()
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/earliest/:count',
    getWebhooksJournalJournalLocal202609BatchEarliestCountHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/latest/:count',
    getWebhooksJournalJournalLocal202609BatchLatestCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks-journal/journal-local/2026-09/batch/read',
    postWebhooksJournalJournalLocal202609BatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/:offset/next/:count',
    getWebhooksJournalJournalLocal202609BatchOffsetNextCountHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/earliest',
    getWebhooksJournalJournalLocal202609EarliestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/latest',
    getWebhooksJournalJournalLocal202609LatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/offset/:offset/next',
    getWebhooksJournalJournalLocal202609OffsetOffsetNextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal-local/2026-09/status/:statusId',
    getWebhooksJournalJournalLocal202609StatusStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal/2026-09/batch/earliest/:count',
    getWebhooksJournalJournal202609BatchEarliestCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal/2026-09/batch/latest/:count',
    getWebhooksJournalJournal202609BatchLatestCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks-journal/journal/2026-09/batch/read',
    postWebhooksJournalJournal202609BatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal/2026-09/batch/:offset/next/:count',
    getWebhooksJournalJournal202609BatchOffsetNextCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal/2026-09/earliest',
    getWebhooksJournalJournal202609EarliestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal/2026-09/latest',
    getWebhooksJournalJournal202609LatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal/2026-09/offset/:offset/next',
    getWebhooksJournalJournal202609OffsetOffsetNextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/journal/2026-09/status/:statusId',
    getWebhooksJournalJournal202609StatusStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks-journal/snapshots/2026-09/crm',
    postWebhooksJournalSnapshots202609CrmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09',
    getWebhooksJournalSubscriptions202609Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks-journal/subscriptions/2026-09',
    postWebhooksJournalSubscriptions202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks-journal/subscriptions/2026-09/filters',
    postWebhooksJournalSubscriptions202609FiltersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/filters/subscription/:subscriptionId',
    getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/filters/:filterId',
    getWebhooksJournalSubscriptions202609FiltersFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/filters/:filterId',
    deleteWebhooksJournalSubscriptions202609FiltersFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/portals/:portalId',
    deleteWebhooksJournalSubscriptions202609PortalsPortalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks-journal/subscriptions/2026-09/:subscriptionId',
    getWebhooksJournalSubscriptions202609SubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks-journal/subscriptions/2026-09/:subscriptionId',
    deleteWebhooksJournalSubscriptions202609SubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
