import { Hono } from 'hono'
import {
  getDocumentsHandler,
  getDocumentsSubjectsHandler,
  getDocumentsDocumentIdHandler,
  getDocumentsDocumentIdProgressHandler,
  postDocumentsDocumentIdRegeneratePreviewHandler,
  getDocumentsDocumentIdSimilarsHandler,
  postDocumentsDocumentIdUseAsDraftHandler,
  postDocumentsDocumentIdUseAsRegularHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    getDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/subjects',
    getDocumentsSubjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:documentId',
    getDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:documentId/progress',
    getDocumentsDocumentIdProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:documentId/regenerate_preview',
    postDocumentsDocumentIdRegeneratePreviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:documentId/similars',
    getDocumentsDocumentIdSimilarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:documentId/use_as_draft',
    postDocumentsDocumentIdUseAsDraftHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:documentId/use_as_regular',
    postDocumentsDocumentIdUseAsRegularHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
