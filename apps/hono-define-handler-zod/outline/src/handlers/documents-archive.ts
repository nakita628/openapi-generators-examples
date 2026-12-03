import { Hono } from 'hono'
import { postDocumentsArchiveHandler } from '../routes'

export const documentsArchiveHandler = new Hono().post(
  '/documents.archive',
  postDocumentsArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
