import { Hono } from 'hono'
import { postDocumentsUsersHandler } from '../routes'

export const documentsUsersHandler = new Hono().post(
  '/documents.users',
  postDocumentsUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
