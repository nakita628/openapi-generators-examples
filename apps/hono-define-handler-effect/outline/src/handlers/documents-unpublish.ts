import { Hono } from 'hono'
import { postDocumentsUnpublishHandler } from '../routes'

export const documentsUnpublishHandler = new Hono().post(
  '/documents.unpublish',
  postDocumentsUnpublishHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
