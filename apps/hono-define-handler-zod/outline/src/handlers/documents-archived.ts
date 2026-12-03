import { Hono } from 'hono'
import { postDocumentsArchivedHandler } from '../routes'

export const documentsArchivedHandler = new Hono().post(
  '/documents.archived',
  postDocumentsArchivedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
