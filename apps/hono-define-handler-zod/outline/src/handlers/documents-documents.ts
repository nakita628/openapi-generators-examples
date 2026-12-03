import { Hono } from 'hono'
import { postDocumentsDocumentsHandler } from '../routes'

export const documentsDocumentsHandler = new Hono().post(
  '/documents.documents',
  postDocumentsDocumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
