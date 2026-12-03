import { Hono } from 'hono'
import { postDocumentsRestoreHandler } from '../routes'

export const documentsRestoreHandler = new Hono().post(
  '/documents.restore',
  postDocumentsRestoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
