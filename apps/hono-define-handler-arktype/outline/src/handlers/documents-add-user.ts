import { Hono } from 'hono'
import { postDocumentsAddUserHandler } from '../routes'

export const documentsAddUserHandler = new Hono().post(
  '/documents.add_user',
  postDocumentsAddUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
