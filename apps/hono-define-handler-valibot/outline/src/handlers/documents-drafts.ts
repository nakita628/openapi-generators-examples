import { Hono } from 'hono'
import { postDocumentsDraftsHandler } from '../routes'

export const documentsDraftsHandler = new Hono().post(
  '/documents.drafts',
  postDocumentsDraftsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
