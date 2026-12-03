import { Hono } from 'hono'
import { postDocumentsListHandler } from '../routes'

export const documentsListHandler = new Hono().post(
  '/documents.list',
  postDocumentsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
