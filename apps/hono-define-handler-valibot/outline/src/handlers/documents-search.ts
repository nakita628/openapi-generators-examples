import { Hono } from 'hono'
import { postDocumentsSearchHandler } from '../routes'

export const documentsSearchHandler = new Hono().post(
  '/documents.search',
  postDocumentsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
