import { Hono } from 'hono'
import { postDocumentsRemoveUserHandler } from '../routes'

export const documentsRemoveUserHandler = new Hono().post(
  '/documents.remove_user',
  postDocumentsRemoveUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
