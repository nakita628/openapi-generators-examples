import { Hono } from 'hono'
import { postGetUploadedDocumentsHandler } from '../routes'

export const getUploadedDocumentsHandler = new Hono().post(
  '/getUploadedDocuments',
  postGetUploadedDocumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
