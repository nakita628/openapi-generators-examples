import { Hono } from 'hono'
import { postDocumentsAddGroupHandler } from '../routes'

export const documentsAddGroupHandler = new Hono().post(
  '/documents.add_group',
  postDocumentsAddGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
