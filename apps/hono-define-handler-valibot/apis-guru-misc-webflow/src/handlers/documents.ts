import { Hono } from 'hono'
import {
  getDocumentsHandler,
  postDocumentsHandler,
  deleteDocumentsHandler,
  optionsDocumentsHandler,
  getDocumentsDocumentIdHandler,
  deleteDocumentsDocumentIdHandler,
  optionsDocumentsDocumentIdHandler,
  patchDocumentsDocumentIdHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    getDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents',
    postDocumentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents',
    deleteDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/documents',
    optionsDocumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:documentId',
    getDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/:documentId',
    deleteDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/documents/:documentId',
    optionsDocumentsDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/documents/:documentId',
    patchDocumentsDocumentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
