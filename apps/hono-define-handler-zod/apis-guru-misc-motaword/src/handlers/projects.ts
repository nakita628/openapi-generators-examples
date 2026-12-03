import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsHandler,
  getProjectsFromInternalIdProjectIdHandler,
  getProjectsVendorHandler,
  getProjectsIdHandler,
  putProjectsIdHandler,
  deleteProjectsIdHandler,
  postProjectsIdAssignCmHandler,
  getProjectsIdCallbackActionTypeHandler,
  postProjectsIdCancelHandler,
  postProjectsIdDeliverHandler,
  getProjectsIdDownloadHandler,
  getProjectsIdDownloadLanguageHandler,
  postProjectsIdEmailQuoteHandler,
  getProjectsIdInvoiceHandler,
  getProjectsIdInvoiceHtmlHandler,
  getProjectsIdInvoicePdfHandler,
  postProjectsIdLaunchHandler,
  postProjectsIdPackageHandler,
  getProjectsIdPackageCheckHandler,
  postProjectsIdPackageLanguageHandler,
  getProjectsIdProgressHandler,
  postProjectsIdRecreateHandler,
  postProjectsIdReportsHandler,
  getProjectsIdSalesActivitiesHandler,
  postProjectsIdSalesActivitiesHandler,
  getProjectsIdWebhooksHandler,
  putProjectsIdWebhooksHandler,
  postProjectsIdWebhooksHandler,
  deleteProjectsIdWebhooksHandler,
  getProjectsProjectIdActivitiesHandler,
  getProjectsProjectIdActivitiesActivityIdHandler,
  postProjectsProjectIdActivitiesActivityIdHandler,
  getProjectsProjectIdActivitiesActivityIdCommentsHandler,
  getProjectsProjectIdCommentsHandler,
  getProjectsProjectIdDocumentsHandler,
  postProjectsProjectIdDocumentsHandler,
  getProjectsProjectIdDocumentsDocumentIdHandler,
  postProjectsProjectIdDocumentsDocumentIdHandler,
  deleteProjectsProjectIdDocumentsDocumentIdHandler,
  getProjectsProjectIdDocumentsDocumentIdDownloadHandler,
  getProjectsProjectIdDocumentsDocumentIdTranslationsHandler,
  getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageHandler,
  getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageHandler,
  getProjectsProjectIdGlossariesHandler,
  postProjectsProjectIdGlossariesHandler,
  getProjectsProjectIdGlossariesGlossaryIdHandler,
  putProjectsProjectIdGlossariesGlossaryIdHandler,
  deleteProjectsProjectIdGlossariesGlossaryIdHandler,
  getProjectsProjectIdGlossariesGlossaryIdDownloadHandler,
  getProjectsProjectIdStringsHandler,
  postProjectsProjectIdStringsPackageHandler,
  getProjectsProjectIdStringsPackageStatusHandler,
  postProjectsProjectIdStringsLanguageCodePackageHandler,
  getProjectsProjectIdStringsLanguageCodePackageStatusHandler,
  getProjectsProjectIdStringsLanguageHandler,
  getProjectsProjectIdStyleguidesHandler,
  postProjectsProjectIdStyleguidesHandler,
  getProjectsProjectIdStyleguidesStyleGuideIdHandler,
  putProjectsProjectIdStyleguidesStyleGuideIdHandler,
  deleteProjectsProjectIdStyleguidesStyleGuideIdHandler,
  getProjectsProjectIdStyleguidesStyleGuideIdDownloadHandler,
  getProjectsProjectIdTranslationsHandler,
  getProjectsProjectIdTranslationsLanguageHandler,
  getProjectsProjectIdVendorsHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/from-internal-id/:projectId',
    getProjectsFromInternalIdProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/vendor',
    getProjectsVendorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id',
    getProjectsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:id',
    putProjectsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:id',
    deleteProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/assign-cm',
    postProjectsIdAssignCmHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/callback/:actionType',
    getProjectsIdCallbackActionTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/cancel',
    postProjectsIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/deliver',
    postProjectsIdDeliverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/download',
    getProjectsIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/download/:language',
    getProjectsIdDownloadLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/email-quote',
    postProjectsIdEmailQuoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/invoice',
    getProjectsIdInvoiceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/invoice.html',
    getProjectsIdInvoiceHtmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/invoice.pdf',
    getProjectsIdInvoicePdfHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/launch',
    postProjectsIdLaunchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/package',
    postProjectsIdPackageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/package/check',
    getProjectsIdPackageCheckHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/package/:language',
    postProjectsIdPackageLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/progress',
    getProjectsIdProgressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/recreate',
    postProjectsIdRecreateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/reports',
    postProjectsIdReportsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/sales/activities',
    getProjectsIdSalesActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/sales/activities',
    postProjectsIdSalesActivitiesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id/webhooks',
    getProjectsIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:id/webhooks',
    putProjectsIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:id/webhooks',
    postProjectsIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:id/webhooks',
    deleteProjectsIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/activities',
    getProjectsProjectIdActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/activities/:activityId',
    getProjectsProjectIdActivitiesActivityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/activities/:activityId',
    postProjectsProjectIdActivitiesActivityIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/activities/:activityId/comments',
    getProjectsProjectIdActivitiesActivityIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/comments',
    getProjectsProjectIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/documents',
    getProjectsProjectIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/documents',
    postProjectsProjectIdDocumentsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/documents/:documentId',
    getProjectsProjectIdDocumentsDocumentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/documents/:documentId',
    postProjectsProjectIdDocumentsDocumentIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/documents/:documentId',
    deleteProjectsProjectIdDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/documents/:documentId/download',
    getProjectsProjectIdDocumentsDocumentIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/documents/:documentId/translations',
    getProjectsProjectIdDocumentsDocumentIdTranslationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/documents/:documentId/translations/download/:language',
    getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:projectId/documents/:documentId/translations/:language',
    getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/glossaries',
    getProjectsProjectIdGlossariesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/glossaries',
    postProjectsProjectIdGlossariesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/glossaries/:glossaryId',
    getProjectsProjectIdGlossariesGlossaryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/glossaries/:glossaryId',
    putProjectsProjectIdGlossariesGlossaryIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/glossaries/:glossaryId',
    deleteProjectsProjectIdGlossariesGlossaryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/glossaries/:glossaryId/download',
    getProjectsProjectIdGlossariesGlossaryIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/strings',
    getProjectsProjectIdStringsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/strings/package',
    postProjectsProjectIdStringsPackageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/strings/package/status',
    getProjectsProjectIdStringsPackageStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/strings/:languageCode/package',
    postProjectsProjectIdStringsLanguageCodePackageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/strings/:languageCode/package/status',
    getProjectsProjectIdStringsLanguageCodePackageStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/strings/:language',
    getProjectsProjectIdStringsLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/styleguides',
    getProjectsProjectIdStyleguidesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/styleguides',
    postProjectsProjectIdStyleguidesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/styleguides/:styleGuideId',
    getProjectsProjectIdStyleguidesStyleGuideIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/styleguides/:styleGuideId',
    putProjectsProjectIdStyleguidesStyleGuideIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/styleguides/:styleGuideId',
    deleteProjectsProjectIdStyleguidesStyleGuideIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/styleguides/:styleGuideId/download',
    getProjectsProjectIdStyleguidesStyleGuideIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/translations',
    getProjectsProjectIdTranslationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/translations/:language',
    getProjectsProjectIdTranslationsLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/vendors',
    getProjectsProjectIdVendorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
