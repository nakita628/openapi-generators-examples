import { Hono } from 'hono'
import { postDocumentsInfoHandler } from '../routes'

export const documentsInfoHandler = new Hono().post(
  '/documents.info',
  postDocumentsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
