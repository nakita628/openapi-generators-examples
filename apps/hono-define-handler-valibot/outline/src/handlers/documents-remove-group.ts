import { Hono } from 'hono'
import { postDocumentsRemoveGroupHandler } from '../routes'

export const documentsRemoveGroupHandler = new Hono().post(
  '/documents.remove_group',
  postDocumentsRemoveGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
