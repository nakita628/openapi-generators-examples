import { Hono } from 'hono'
import { postDocumentsViewedHandler } from '../routes'

export const documentsViewedHandler = new Hono().post(
  '/documents.viewed',
  postDocumentsViewedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
