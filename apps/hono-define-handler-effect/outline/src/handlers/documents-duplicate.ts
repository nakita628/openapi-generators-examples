import { Hono } from 'hono'
import { postDocumentsDuplicateHandler } from '../routes'

export const documentsDuplicateHandler = new Hono().post(
  '/documents.duplicate',
  postDocumentsDuplicateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
