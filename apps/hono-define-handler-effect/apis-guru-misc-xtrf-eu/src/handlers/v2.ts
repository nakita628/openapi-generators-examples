import { Hono } from 'hono'
import {
  getV2JobsForExternalIdHandler,
  getV2JobsJobIdHandler,
  putV2JobsJobIdDatesHandler,
  postV2JobsJobIdFilesAddExternalLinkHandler,
  getV2JobsJobIdFilesDeliveredHandler,
  putV2JobsJobIdFilesDeliveredAddHandler,
  postV2JobsJobIdFilesDeliveredAddLinkHandler,
  postV2JobsJobIdFilesDeliveredUploadHandler,
  getV2JobsJobIdFilesSharedReferenceFilesHandler,
  putV2JobsJobIdFilesSharedReferenceFilesShareHandler,
  getV2JobsJobIdFilesSharedWorkFilesHandler,
  putV2JobsJobIdFilesSharedWorkFilesShareHandler,
  putV2JobsJobIdFilesStopSharingHandler,
  putV2JobsJobIdInstructionsHandler,
  putV2JobsJobIdStatusHandler,
  putV2JobsJobIdVendorHandler,
  postV2ProjectsHandler,
  postV2ProjectsFilesArchiveHandler,
  getV2ProjectsFilesFileIdHandler,
  getV2ProjectsFilesFileIdDownloadFileNameHandler,
  getV2ProjectsForExternalIdExternalProjectIdHandler,
  getV2ProjectsProjectIdHandler,
  postV2ProjectsProjectIdAddJobHandler,
  getV2ProjectsProjectIdCatToolProjectHandler,
  getV2ProjectsProjectIdClientContactsHandler,
  putV2ProjectsProjectIdClientContactsHandler,
  putV2ProjectsProjectIdClientDeadlineHandler,
  putV2ProjectsProjectIdClientNotesHandler,
  putV2ProjectsProjectIdClientReferenceNumberHandler,
  getV2ProjectsProjectIdCustomFieldsHandler,
  putV2ProjectsProjectIdCustomFieldsKeyHandler,
  getV2ProjectsProjectIdFilesHandler,
  putV2ProjectsProjectIdFilesAddHandler,
  postV2ProjectsProjectIdFilesAddExternalLinkHandler,
  postV2ProjectsProjectIdFilesAddLinkHandler,
  getV2ProjectsProjectIdFilesDeliverableHandler,
  postV2ProjectsProjectIdFilesUploadHandler,
  getV2ProjectsProjectIdFinanceHandler,
  postV2ProjectsProjectIdFinancePayablesHandler,
  putV2ProjectsProjectIdFinancePayablesPayableIdHandler,
  deleteV2ProjectsProjectIdFinancePayablesPayableIdHandler,
  postV2ProjectsProjectIdFinanceReceivablesHandler,
  putV2ProjectsProjectIdFinanceReceivablesReceivableIdHandler,
  deleteV2ProjectsProjectIdFinanceReceivablesReceivableIdHandler,
  putV2ProjectsProjectIdInternalNotesHandler,
  getV2ProjectsProjectIdJobsHandler,
  putV2ProjectsProjectIdOrderDateHandler,
  getV2ProjectsProjectIdProcessHandler,
  putV2ProjectsProjectIdSourceLanguageHandler,
  putV2ProjectsProjectIdSpecializationHandler,
  putV2ProjectsProjectIdStatusHandler,
  putV2ProjectsProjectIdTargetLanguagesHandler,
  putV2ProjectsProjectIdVendorInstructionsHandler,
  putV2ProjectsProjectIdVolumeHandler,
  postV2QuotesHandler,
  postV2QuotesFilesArchiveHandler,
  getV2QuotesFilesFileIdHandler,
  getV2QuotesFilesFileIdDownloadFileNameHandler,
  getV2QuotesQuoteIdHandler,
  putV2QuotesQuoteIdBusinessDaysHandler,
  getV2QuotesQuoteIdClientContactsHandler,
  putV2QuotesQuoteIdClientContactsHandler,
  putV2QuotesQuoteIdClientNotesHandler,
  putV2QuotesQuoteIdClientReferenceNumberHandler,
  getV2QuotesQuoteIdCustomFieldsHandler,
  putV2QuotesQuoteIdCustomFieldsKeyHandler,
  putV2QuotesQuoteIdExpectedDeliveryDateHandler,
  getV2QuotesQuoteIdFilesHandler,
  putV2QuotesQuoteIdFilesAddHandler,
  postV2QuotesQuoteIdFilesUploadHandler,
  getV2QuotesQuoteIdFinanceHandler,
  postV2QuotesQuoteIdFinancePayablesHandler,
  putV2QuotesQuoteIdFinancePayablesPayableIdHandler,
  deleteV2QuotesQuoteIdFinancePayablesPayableIdHandler,
  postV2QuotesQuoteIdFinanceReceivablesHandler,
  putV2QuotesQuoteIdFinanceReceivablesReceivableIdHandler,
  deleteV2QuotesQuoteIdFinanceReceivablesReceivableIdHandler,
  putV2QuotesQuoteIdInternalNotesHandler,
  getV2QuotesQuoteIdJobsHandler,
  putV2QuotesQuoteIdQuoteExpiryHandler,
  putV2QuotesQuoteIdSourceLanguageHandler,
  putV2QuotesQuoteIdSpecializationHandler,
  putV2QuotesQuoteIdStatusHandler,
  putV2QuotesQuoteIdTargetLanguagesHandler,
  putV2QuotesQuoteIdVendorInstructionsHandler,
  putV2QuotesQuoteIdVolumeHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/jobs/for-external-id',
    getV2JobsForExternalIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/jobs/:jobId',
    getV2JobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/jobs/:jobId/dates',
    putV2JobsJobIdDatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/jobs/:jobId/files/addExternalLink',
    postV2JobsJobIdFilesAddExternalLinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/jobs/:jobId/files/delivered',
    getV2JobsJobIdFilesDeliveredHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/jobs/:jobId/files/delivered/add',
    putV2JobsJobIdFilesDeliveredAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/addLink',
    postV2JobsJobIdFilesDeliveredAddLinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/upload',
    postV2JobsJobIdFilesDeliveredUploadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/jobs/:jobId/files/sharedReferenceFiles',
    getV2JobsJobIdFilesSharedReferenceFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/jobs/:jobId/files/sharedReferenceFiles/share',
    putV2JobsJobIdFilesSharedReferenceFilesShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/jobs/:jobId/files/sharedWorkFiles',
    getV2JobsJobIdFilesSharedWorkFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/jobs/:jobId/files/sharedWorkFiles/share',
    putV2JobsJobIdFilesSharedWorkFilesShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/jobs/:jobId/files/stopSharing',
    putV2JobsJobIdFilesStopSharingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/jobs/:jobId/instructions',
    putV2JobsJobIdInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/jobs/:jobId/status',
    putV2JobsJobIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/jobs/:jobId/vendor',
    putV2JobsJobIdVendorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/projects',
    postV2ProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/projects/files/archive',
    postV2ProjectsFilesArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/files/:fileId',
    getV2ProjectsFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/files/:fileId/download/:fileName',
    getV2ProjectsFilesFileIdDownloadFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/for-external-id/:externalProjectId',
    getV2ProjectsForExternalIdExternalProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId',
    getV2ProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/projects/:projectId/addJob',
    postV2ProjectsProjectIdAddJobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId/catToolProject',
    getV2ProjectsProjectIdCatToolProjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId/clientContacts',
    getV2ProjectsProjectIdClientContactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/clientContacts',
    putV2ProjectsProjectIdClientContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/clientDeadline',
    putV2ProjectsProjectIdClientDeadlineHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/clientNotes',
    putV2ProjectsProjectIdClientNotesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/clientReferenceNumber',
    putV2ProjectsProjectIdClientReferenceNumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId/customFields',
    getV2ProjectsProjectIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/customFields/:key',
    putV2ProjectsProjectIdCustomFieldsKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId/files',
    getV2ProjectsProjectIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/files/add',
    putV2ProjectsProjectIdFilesAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/projects/:projectId/files/addExternalLink',
    postV2ProjectsProjectIdFilesAddExternalLinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/projects/:projectId/files/addLink',
    postV2ProjectsProjectIdFilesAddLinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId/files/deliverable',
    getV2ProjectsProjectIdFilesDeliverableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/projects/:projectId/files/upload',
    postV2ProjectsProjectIdFilesUploadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId/finance',
    getV2ProjectsProjectIdFinanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/projects/:projectId/finance/payables',
    postV2ProjectsProjectIdFinancePayablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/finance/payables/:payableId',
    putV2ProjectsProjectIdFinancePayablesPayableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/projects/:projectId/finance/payables/:payableId',
    deleteV2ProjectsProjectIdFinancePayablesPayableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/projects/:projectId/finance/receivables',
    postV2ProjectsProjectIdFinanceReceivablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    putV2ProjectsProjectIdFinanceReceivablesReceivableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    deleteV2ProjectsProjectIdFinanceReceivablesReceivableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/internalNotes',
    putV2ProjectsProjectIdInternalNotesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId/jobs',
    getV2ProjectsProjectIdJobsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/orderDate',
    putV2ProjectsProjectIdOrderDateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:projectId/process',
    getV2ProjectsProjectIdProcessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/sourceLanguage',
    putV2ProjectsProjectIdSourceLanguageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/specialization',
    putV2ProjectsProjectIdSpecializationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/status',
    putV2ProjectsProjectIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/targetLanguages',
    putV2ProjectsProjectIdTargetLanguagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/vendorInstructions',
    putV2ProjectsProjectIdVendorInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/projects/:projectId/volume',
    putV2ProjectsProjectIdVolumeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/quotes',
    postV2QuotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/quotes/files/archive',
    postV2QuotesFilesArchiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/quotes/files/:fileId',
    getV2QuotesFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/quotes/files/:fileId/download/:fileName',
    getV2QuotesFilesFileIdDownloadFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/quotes/:quoteId',
    getV2QuotesQuoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/businessDays',
    putV2QuotesQuoteIdBusinessDaysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/quotes/:quoteId/clientContacts',
    getV2QuotesQuoteIdClientContactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/clientContacts',
    putV2QuotesQuoteIdClientContactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/clientNotes',
    putV2QuotesQuoteIdClientNotesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/clientReferenceNumber',
    putV2QuotesQuoteIdClientReferenceNumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/quotes/:quoteId/customFields',
    getV2QuotesQuoteIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/customFields/:key',
    putV2QuotesQuoteIdCustomFieldsKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/expectedDeliveryDate',
    putV2QuotesQuoteIdExpectedDeliveryDateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/quotes/:quoteId/files',
    getV2QuotesQuoteIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/files/add',
    putV2QuotesQuoteIdFilesAddHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/quotes/:quoteId/files/upload',
    postV2QuotesQuoteIdFilesUploadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/quotes/:quoteId/finance',
    getV2QuotesQuoteIdFinanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/quotes/:quoteId/finance/payables',
    postV2QuotesQuoteIdFinancePayablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    putV2QuotesQuoteIdFinancePayablesPayableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    deleteV2QuotesQuoteIdFinancePayablesPayableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/quotes/:quoteId/finance/receivables',
    postV2QuotesQuoteIdFinanceReceivablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    putV2QuotesQuoteIdFinanceReceivablesReceivableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    deleteV2QuotesQuoteIdFinanceReceivablesReceivableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/internalNotes',
    putV2QuotesQuoteIdInternalNotesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/quotes/:quoteId/jobs',
    getV2QuotesQuoteIdJobsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/quoteExpiry',
    putV2QuotesQuoteIdQuoteExpiryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/sourceLanguage',
    putV2QuotesQuoteIdSourceLanguageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/specialization',
    putV2QuotesQuoteIdSpecializationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/status',
    putV2QuotesQuoteIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/targetLanguages',
    putV2QuotesQuoteIdTargetLanguagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/vendorInstructions',
    putV2QuotesQuoteIdVendorInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/quotes/:quoteId/volume',
    putV2QuotesQuoteIdVolumeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
