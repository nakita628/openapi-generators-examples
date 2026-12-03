import { Hono } from 'hono'
import {
  getContinuousProjectsHandler,
  postContinuousProjectsHandler,
  getContinuousProjectsIdHandler,
  postContinuousProjectsIdHandler,
  deleteContinuousProjectsIdHandler,
  getContinuousProjectsIdAnalyticsTokenHandler,
  postContinuousProjectsIdCollectAnalyticsHandler,
  postContinuousProjectsIdCompleteHandler,
  postContinuousProjectsIdDocumentsQuoteHandler,
  postContinuousProjectsIdDocumentsDocumentIdCompleteHandler,
  postContinuousProjectsIdDocumentsDocumentIdQuoteHandler,
  postContinuousProjectsIdLanguagesQuoteHandler,
  postContinuousProjectsIdLanguagesTargetLanguageCompleteHandler,
  postContinuousProjectsIdLanguagesTargetLanguageQuoteHandler,
  getContinuousProjectsIdSubscriptionHandler,
  putContinuousProjectsIdSubscriptionHandler,
  postContinuousProjectsIdSubscriptionHandler,
  deleteContinuousProjectsIdSubscriptionHandler,
  putContinuousProjectsIdSubscriptionPaymentHandler,
  postContinuousProjectsIdTranslateTargetLanguageHandler,
  getContinuousProjectsProjectIdDocumentsHandler,
  postContinuousProjectsProjectIdDocumentsHandler,
  postContinuousProjectsProjectIdDocumentsProgressHandler,
  postContinuousProjectsProjectIdDocumentsStringsHandler,
  getContinuousProjectsProjectIdDocumentsDocumentIdHandler,
  postContinuousProjectsProjectIdDocumentsDocumentIdHandler,
  getContinuousProjectsProjectIdDocumentsDocumentIdProgressHandler,
  getContinuousProjectsProjectIdDocumentsDocumentIdStringsHandler,
  getContinuousProjectsProjectIdInvoicesHandler,
  getContinuousProjectsProjectIdProgressHandler,
  getContinuousProjectsProjectIdStringsHandler,
  getContinuousProjectsProjectIdStringsCachedHandler,
  deleteContinuousProjectsProjectIdStringsCachedHandler,
  postContinuousProjectsProjectIdStringsRecacheTmsHandler,
  getContinuousProjectsProjectIdWidgetsHandler,
  postContinuousProjectsProjectIdWidgetsHandler,
  getContinuousProjectsProjectIdWidgetsWidgetIdHandler,
  postContinuousProjectsProjectIdWidgetsWidgetIdHandler,
  deleteContinuousProjectsProjectIdWidgetsWidgetIdHandler,
  postContinuousProjectsProjectIdWidgetsWidgetIdResetTokenHandler,
} from '../routes'

export const continuousProjectsHandler = new Hono()
  .get(
    '/continuous_projects',
    getContinuousProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects',
    postContinuousProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:id',
    getContinuousProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id',
    postContinuousProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/continuous_projects/:id',
    deleteContinuousProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:id/analytics-token',
    getContinuousProjectsIdAnalyticsTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/collect-analytics',
    postContinuousProjectsIdCollectAnalyticsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/complete',
    postContinuousProjectsIdCompleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/documents/quote',
    postContinuousProjectsIdDocumentsQuoteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/documents/:documentId/complete',
    postContinuousProjectsIdDocumentsDocumentIdCompleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/documents/:documentId/quote',
    postContinuousProjectsIdDocumentsDocumentIdQuoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/languages/quote',
    postContinuousProjectsIdLanguagesQuoteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/languages/:targetLanguage/complete',
    postContinuousProjectsIdLanguagesTargetLanguageCompleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/languages/:targetLanguage/quote',
    postContinuousProjectsIdLanguagesTargetLanguageQuoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:id/subscription',
    getContinuousProjectsIdSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/continuous_projects/:id/subscription',
    putContinuousProjectsIdSubscriptionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/subscription',
    postContinuousProjectsIdSubscriptionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/continuous_projects/:id/subscription',
    deleteContinuousProjectsIdSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/continuous_projects/:id/subscription/payment',
    putContinuousProjectsIdSubscriptionPaymentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:id/translate/:targetLanguage',
    postContinuousProjectsIdTranslateTargetLanguageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/documents',
    getContinuousProjectsProjectIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:projectId/documents',
    postContinuousProjectsProjectIdDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:projectId/documents/progress',
    postContinuousProjectsProjectIdDocumentsProgressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:projectId/documents/strings',
    postContinuousProjectsProjectIdDocumentsStringsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId',
    getContinuousProjectsProjectIdDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:projectId/documents/:documentId',
    postContinuousProjectsProjectIdDocumentsDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId/progress',
    getContinuousProjectsProjectIdDocumentsDocumentIdProgressHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId/strings',
    getContinuousProjectsProjectIdDocumentsDocumentIdStringsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/invoices',
    getContinuousProjectsProjectIdInvoicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/progress',
    getContinuousProjectsProjectIdProgressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/strings',
    getContinuousProjectsProjectIdStringsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/strings/cached',
    getContinuousProjectsProjectIdStringsCachedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/continuous_projects/:projectId/strings/cached',
    deleteContinuousProjectsProjectIdStringsCachedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:projectId/strings/recache-tms',
    postContinuousProjectsProjectIdStringsRecacheTmsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/widgets',
    getContinuousProjectsProjectIdWidgetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:projectId/widgets',
    postContinuousProjectsProjectIdWidgetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/continuous_projects/:projectId/widgets/:widgetId',
    getContinuousProjectsProjectIdWidgetsWidgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:projectId/widgets/:widgetId',
    postContinuousProjectsProjectIdWidgetsWidgetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/continuous_projects/:projectId/widgets/:widgetId',
    deleteContinuousProjectsProjectIdWidgetsWidgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/continuous_projects/:projectId/widgets/:widgetId/reset-token',
    postContinuousProjectsProjectIdWidgetsWidgetIdResetTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
