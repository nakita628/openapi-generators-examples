import { Hono } from 'hono'
import {
  getDocumentsHandler,
  getDocumentsDocumentIdHandler,
  deleteDocumentsDocumentIdHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    getDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:documentId',
    getDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/:documentId',
    deleteDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
