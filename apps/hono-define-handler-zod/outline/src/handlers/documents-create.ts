import { Hono } from 'hono'
import { postDocumentsCreateHandler } from '../routes'

export const documentsCreateHandler = new Hono().post(
  '/documents.create',
  postDocumentsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
