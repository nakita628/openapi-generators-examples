import { Hono } from 'hono'
import { getDocumentsHandler, getDocumentsDocumentIdHandler } from '../routes'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    getDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:document_id',
    getDocumentsDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
