import { Hono } from 'hono'
import {
  getInboxesHandler,
  postInboxesHandler,
  getInboxesInboxIdHandler,
  deleteInboxesInboxIdHandler,
  patchInboxesInboxIdHandler,
  getInboxesInboxIdDocumentVersionsHandler,
  getInboxesInboxIdDocumentsHandler,
  deleteInboxesInboxIdDocumentsHandler,
  getInboxesInboxIdPaginatedHandler,
  postInboxesInboxIdReprocessHandler,
} from '../routes'

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    getInboxesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inboxes',
    postInboxesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id',
    getInboxesInboxIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/inboxes/:inbox_id',
    deleteInboxesInboxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/inboxes/:inbox_id',
    patchInboxesInboxIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/document_versions',
    getInboxesInboxIdDocumentVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/documents',
    getInboxesInboxIdDocumentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/inboxes/:inbox_id/documents',
    deleteInboxesInboxIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inboxes/:inbox_id/paginated',
    getInboxesInboxIdPaginatedHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inboxes/:inbox_id/reprocess',
    postInboxesInboxIdReprocessHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
