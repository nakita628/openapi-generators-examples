import { Hono } from 'hono'
import {
  getExtrasConfigContextsIndexHandler,
  putExtrasConfigContextsIndexHandler,
  postExtrasConfigContextsIndexHandler,
  deleteExtrasConfigContextsIndexHandler,
  patchExtrasConfigContextsIndexHandler,
  getExtrasConfigContextsIdIndexHandler,
  putExtrasConfigContextsIdIndexHandler,
  deleteExtrasConfigContextsIdIndexHandler,
  patchExtrasConfigContextsIdIndexHandler,
  getExtrasContentTypesIndexHandler,
  getExtrasContentTypesIdIndexHandler,
  getExtrasCustomFieldsIndexHandler,
  putExtrasCustomFieldsIndexHandler,
  postExtrasCustomFieldsIndexHandler,
  deleteExtrasCustomFieldsIndexHandler,
  patchExtrasCustomFieldsIndexHandler,
  getExtrasCustomFieldsIdIndexHandler,
  putExtrasCustomFieldsIdIndexHandler,
  deleteExtrasCustomFieldsIdIndexHandler,
  patchExtrasCustomFieldsIdIndexHandler,
  getExtrasCustomLinksIndexHandler,
  putExtrasCustomLinksIndexHandler,
  postExtrasCustomLinksIndexHandler,
  deleteExtrasCustomLinksIndexHandler,
  patchExtrasCustomLinksIndexHandler,
  getExtrasCustomLinksIdIndexHandler,
  putExtrasCustomLinksIdIndexHandler,
  deleteExtrasCustomLinksIdIndexHandler,
  patchExtrasCustomLinksIdIndexHandler,
  getExtrasExportTemplatesIndexHandler,
  putExtrasExportTemplatesIndexHandler,
  postExtrasExportTemplatesIndexHandler,
  deleteExtrasExportTemplatesIndexHandler,
  patchExtrasExportTemplatesIndexHandler,
  getExtrasExportTemplatesIdIndexHandler,
  putExtrasExportTemplatesIdIndexHandler,
  deleteExtrasExportTemplatesIdIndexHandler,
  patchExtrasExportTemplatesIdIndexHandler,
  getExtrasImageAttachmentsIndexHandler,
  putExtrasImageAttachmentsIndexHandler,
  postExtrasImageAttachmentsIndexHandler,
  deleteExtrasImageAttachmentsIndexHandler,
  patchExtrasImageAttachmentsIndexHandler,
  getExtrasImageAttachmentsIdIndexHandler,
  putExtrasImageAttachmentsIdIndexHandler,
  deleteExtrasImageAttachmentsIdIndexHandler,
  patchExtrasImageAttachmentsIdIndexHandler,
  getExtrasJobResultsIndexHandler,
  getExtrasJobResultsIdIndexHandler,
  getExtrasJournalEntriesIndexHandler,
  putExtrasJournalEntriesIndexHandler,
  postExtrasJournalEntriesIndexHandler,
  deleteExtrasJournalEntriesIndexHandler,
  patchExtrasJournalEntriesIndexHandler,
  getExtrasJournalEntriesIdIndexHandler,
  putExtrasJournalEntriesIdIndexHandler,
  deleteExtrasJournalEntriesIdIndexHandler,
  patchExtrasJournalEntriesIdIndexHandler,
  getExtrasObjectChangesIndexHandler,
  getExtrasObjectChangesIdIndexHandler,
  getExtrasReportsIndexHandler,
  getExtrasReportsIdIndexHandler,
  postExtrasReportsIdRunIndexHandler,
  getExtrasSavedFiltersIndexHandler,
  putExtrasSavedFiltersIndexHandler,
  postExtrasSavedFiltersIndexHandler,
  deleteExtrasSavedFiltersIndexHandler,
  patchExtrasSavedFiltersIndexHandler,
  getExtrasSavedFiltersIdIndexHandler,
  putExtrasSavedFiltersIdIndexHandler,
  deleteExtrasSavedFiltersIdIndexHandler,
  patchExtrasSavedFiltersIdIndexHandler,
  getExtrasScriptsIndexHandler,
  getExtrasScriptsIdIndexHandler,
  getExtrasTagsIndexHandler,
  putExtrasTagsIndexHandler,
  postExtrasTagsIndexHandler,
  deleteExtrasTagsIndexHandler,
  patchExtrasTagsIndexHandler,
  getExtrasTagsIdIndexHandler,
  putExtrasTagsIdIndexHandler,
  deleteExtrasTagsIdIndexHandler,
  patchExtrasTagsIdIndexHandler,
  getExtrasWebhooksIndexHandler,
  putExtrasWebhooksIndexHandler,
  postExtrasWebhooksIndexHandler,
  deleteExtrasWebhooksIndexHandler,
  patchExtrasWebhooksIndexHandler,
  getExtrasWebhooksIdIndexHandler,
  putExtrasWebhooksIdIndexHandler,
  deleteExtrasWebhooksIdIndexHandler,
  patchExtrasWebhooksIdIndexHandler,
} from '../routes'

export const extrasHandler = new Hono()
  .get(
    '/extras/config-contexts/',
    getExtrasConfigContextsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/config-contexts/',
    putExtrasConfigContextsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/config-contexts/',
    postExtrasConfigContextsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/config-contexts/',
    deleteExtrasConfigContextsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/config-contexts/',
    patchExtrasConfigContextsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/config-contexts/:id/',
    getExtrasConfigContextsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/config-contexts/:id/',
    putExtrasConfigContextsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/config-contexts/:id/',
    deleteExtrasConfigContextsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/config-contexts/:id/',
    patchExtrasConfigContextsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/content-types/',
    getExtrasContentTypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/content-types/:id/',
    getExtrasContentTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/custom-fields/',
    getExtrasCustomFieldsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/custom-fields/',
    putExtrasCustomFieldsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/custom-fields/',
    postExtrasCustomFieldsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/custom-fields/',
    deleteExtrasCustomFieldsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/custom-fields/',
    patchExtrasCustomFieldsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/custom-fields/:id/',
    getExtrasCustomFieldsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/custom-fields/:id/',
    putExtrasCustomFieldsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/custom-fields/:id/',
    deleteExtrasCustomFieldsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/custom-fields/:id/',
    patchExtrasCustomFieldsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/custom-links/',
    getExtrasCustomLinksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/custom-links/',
    putExtrasCustomLinksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/custom-links/',
    postExtrasCustomLinksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/custom-links/',
    deleteExtrasCustomLinksIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/custom-links/',
    patchExtrasCustomLinksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/custom-links/:id/',
    getExtrasCustomLinksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/custom-links/:id/',
    putExtrasCustomLinksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/custom-links/:id/',
    deleteExtrasCustomLinksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/custom-links/:id/',
    patchExtrasCustomLinksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/export-templates/',
    getExtrasExportTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/export-templates/',
    putExtrasExportTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/export-templates/',
    postExtrasExportTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/export-templates/',
    deleteExtrasExportTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/export-templates/',
    patchExtrasExportTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/export-templates/:id/',
    getExtrasExportTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/export-templates/:id/',
    putExtrasExportTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/export-templates/:id/',
    deleteExtrasExportTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/export-templates/:id/',
    patchExtrasExportTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/image-attachments/',
    getExtrasImageAttachmentsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/image-attachments/',
    putExtrasImageAttachmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/image-attachments/',
    postExtrasImageAttachmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/image-attachments/',
    deleteExtrasImageAttachmentsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/image-attachments/',
    patchExtrasImageAttachmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/image-attachments/:id/',
    getExtrasImageAttachmentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/image-attachments/:id/',
    putExtrasImageAttachmentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/image-attachments/:id/',
    deleteExtrasImageAttachmentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/image-attachments/:id/',
    patchExtrasImageAttachmentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/job-results/',
    getExtrasJobResultsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/job-results/:id/',
    getExtrasJobResultsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/journal-entries/',
    getExtrasJournalEntriesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/journal-entries/',
    putExtrasJournalEntriesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/journal-entries/',
    postExtrasJournalEntriesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/journal-entries/',
    deleteExtrasJournalEntriesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/journal-entries/',
    patchExtrasJournalEntriesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/journal-entries/:id/',
    getExtrasJournalEntriesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/journal-entries/:id/',
    putExtrasJournalEntriesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/journal-entries/:id/',
    deleteExtrasJournalEntriesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/journal-entries/:id/',
    patchExtrasJournalEntriesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/object-changes/',
    getExtrasObjectChangesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/object-changes/:id/',
    getExtrasObjectChangesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/reports/',
    getExtrasReportsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/reports/:id/',
    getExtrasReportsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/reports/:id/run/',
    postExtrasReportsIdRunIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/saved-filters/',
    getExtrasSavedFiltersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/saved-filters/',
    putExtrasSavedFiltersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/saved-filters/',
    postExtrasSavedFiltersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/saved-filters/',
    deleteExtrasSavedFiltersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/saved-filters/',
    patchExtrasSavedFiltersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/saved-filters/:id/',
    getExtrasSavedFiltersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/saved-filters/:id/',
    putExtrasSavedFiltersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/saved-filters/:id/',
    deleteExtrasSavedFiltersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/saved-filters/:id/',
    patchExtrasSavedFiltersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/scripts/',
    getExtrasScriptsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/scripts/:id/',
    getExtrasScriptsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/tags/',
    getExtrasTagsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/tags/',
    putExtrasTagsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/tags/',
    postExtrasTagsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/tags/',
    deleteExtrasTagsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/tags/',
    patchExtrasTagsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/tags/:id/',
    getExtrasTagsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/tags/:id/',
    putExtrasTagsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/tags/:id/',
    deleteExtrasTagsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/tags/:id/',
    patchExtrasTagsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/webhooks/',
    getExtrasWebhooksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/webhooks/',
    putExtrasWebhooksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/webhooks/',
    postExtrasWebhooksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/webhooks/',
    deleteExtrasWebhooksIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/webhooks/',
    patchExtrasWebhooksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/webhooks/:id/',
    getExtrasWebhooksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/webhooks/:id/',
    putExtrasWebhooksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/webhooks/:id/',
    deleteExtrasWebhooksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/webhooks/:id/',
    patchExtrasWebhooksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
