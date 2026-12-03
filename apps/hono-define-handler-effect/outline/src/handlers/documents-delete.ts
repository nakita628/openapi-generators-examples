import { Hono } from 'hono'
import { postDocumentsDeleteHandler } from '../routes'

export const documentsDeleteHandler = new Hono().post(
  '/documents.delete',
  postDocumentsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
