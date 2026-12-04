import { Hono } from 'hono'
import {
  getApiRnsPubCyclesHandler,
  getApiRnsPubCyclesCycleIdHandler,
  postApiRnsPubCyclesCycleIdRetryHandler,
  getApiRnsPubSubscriptionsHandler,
  postApiRnsPubSubscriptionsHandler,
  postApiRnsPubSubscriptionsSimulateHandler,
  getApiRnsPubSubscriptionsIdHandler,
  patchApiRnsPubSubscriptionsIdHandler,
  postApiRnsPubSubscriptionsIdItemsHandler,
  deleteApiRnsPubSubscriptionsIdItemsItemIdHandler,
  patchApiRnsPubSubscriptionsIdItemsItemIdHandler,
  postApiRnsPubSubscriptionsIdSimulateHandler,
  getApiRnsPubSubscriptionsSubscriptionIdConversationMessageHandler,
  getApiRnsPvtPlansHandler,
  getApiRnsPvtPlansIdHandler,
  getApiRnsPvtReportsHandler,
  postApiRnsPvtReportsReportNameDocumentsHandler,
  getApiRnsPvtReportsReportNameDocumentsDocumentIdHandler,
  getApiRnsSettingsHandler,
  postApiRnsSettingsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/rns/pub/cycles',
    getApiRnsPubCyclesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rns/pub/cycles/:cycleId',
    getApiRnsPubCyclesCycleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rns/pub/cycles/:cycleId/retry',
    postApiRnsPubCyclesCycleIdRetryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rns/pub/subscriptions',
    getApiRnsPubSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rns/pub/subscriptions',
    postApiRnsPubSubscriptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rns/pub/subscriptions/simulate',
    postApiRnsPubSubscriptionsSimulateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rns/pub/subscriptions/:id',
    getApiRnsPubSubscriptionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/rns/pub/subscriptions/:id',
    patchApiRnsPubSubscriptionsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rns/pub/subscriptions/:id/items',
    postApiRnsPubSubscriptionsIdItemsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/rns/pub/subscriptions/:id/items/:itemId',
    deleteApiRnsPubSubscriptionsIdItemsItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/rns/pub/subscriptions/:id/items/:itemId',
    patchApiRnsPubSubscriptionsIdItemsItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rns/pub/subscriptions/:id/simulate',
    postApiRnsPubSubscriptionsIdSimulateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rns/pub/subscriptions/:subscriptionId/conversation-message',
    getApiRnsPubSubscriptionsSubscriptionIdConversationMessageHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/rns/pvt/plans',
    getApiRnsPvtPlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rns/pvt/plans/:id',
    getApiRnsPvtPlansIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rns/pvt/reports',
    getApiRnsPvtReportsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rns/pvt/reports/:reportName/documents',
    postApiRnsPvtReportsReportNameDocumentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rns/pvt/reports/:reportName/documents/:documentId',
    getApiRnsPvtReportsReportNameDocumentsDocumentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rns/settings',
    getApiRnsSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rns/settings',
    postApiRnsSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
