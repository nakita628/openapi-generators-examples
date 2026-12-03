import { Hono } from 'hono'
import {
  postDocumentsIndexHandler,
  postDocumentsCustomOutputHandler,
  postDocumentsEnrichHandler,
  postDocumentsFileQueryDataTypeHandler,
  postDocumentsQueryQueryTypeHandler,
  getDocumentsDocumentIdHandler,
  deleteDocumentsDocumentIdHandler,
  postDocumentsDocumentIdCompareVersionsHandler,
  getDocumentsDocumentIdCustomOutputHandler,
  postDocumentsDocumentIdFeedbackHandler,
  getDocumentsDocumentIdLastVersionHandler,
  getDocumentsDocumentIdOriginalFileHandler,
  getDocumentsDocumentIdPagePageRangeHandler,
  getDocumentsDocumentIdPageThumbnailPageRangeHandler,
  postDocumentsDocumentIdProcessTableAnnotationHandler,
  postDocumentsDocumentIdReprocessHandler,
  getDocumentsDocumentIdReversePageRangeHandler,
  postDocumentsDocumentIdStatusDataHandler,
  getDocumentsDocumentIdTextHandler,
  getDocumentsDocumentIdWorkflowHandler,
  postDocumentsInboxIdHandler,
  patchDocumentsInboxIdCopyInboxHandler,
  patchDocumentsInboxIdMoveInboxHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .post(
    '/documents/',
    postDocumentsIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/custom_output',
    postDocumentsCustomOutputHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/enrich',
    postDocumentsEnrichHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/file_query/:data_type',
    postDocumentsFileQueryDataTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/query/:query_type',
    postDocumentsQueryQueryTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id',
    getDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/:document_id',
    deleteDocumentsDocumentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:document_id/compare_versions',
    postDocumentsDocumentIdCompareVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id/custom_output',
    getDocumentsDocumentIdCustomOutputHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:document_id/feedback',
    postDocumentsDocumentIdFeedbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id/last_version',
    getDocumentsDocumentIdLastVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id/original_file',
    getDocumentsDocumentIdOriginalFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id/page/:page_range',
    getDocumentsDocumentIdPagePageRangeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id/page_thumbnail/:page_range',
    getDocumentsDocumentIdPageThumbnailPageRangeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:document_id/process_table_annotation',
    postDocumentsDocumentIdProcessTableAnnotationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:document_id/reprocess',
    postDocumentsDocumentIdReprocessHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id/reverse/:page_range',
    getDocumentsDocumentIdReversePageRangeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:document_id/status_data',
    postDocumentsDocumentIdStatusDataHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id/text',
    getDocumentsDocumentIdTextHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id/workflow',
    getDocumentsDocumentIdWorkflowHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:inbox_id',
    postDocumentsInboxIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/documents/:inbox_id/copy_inbox',
    patchDocumentsInboxIdCopyInboxHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/documents/:inbox_id/move_inbox',
    patchDocumentsInboxIdMoveInboxHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
