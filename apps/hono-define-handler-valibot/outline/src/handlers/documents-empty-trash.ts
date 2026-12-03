import { Hono } from 'hono'
import { postDocumentsEmptyTrashHandler } from '../routes'

export const documentsEmptyTrashHandler = new Hono().post(
  '/documents.empty_trash',
  postDocumentsEmptyTrashHandler(async (c) => { throw new Error('Not implemented') }),
)
