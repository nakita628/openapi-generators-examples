import { Hono } from 'hono'
import { postDocumentsUpdateHandler } from '../routes'

export const documentsUpdateHandler = new Hono().post(
  '/documents.update',
  postDocumentsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
