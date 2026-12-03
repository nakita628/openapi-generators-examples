import { Hono } from 'hono'
import { postDocumentsDeletedHandler } from '../routes'

export const documentsDeletedHandler = new Hono().post(
  '/documents.deleted',
  postDocumentsDeletedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
