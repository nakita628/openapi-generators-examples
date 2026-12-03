import { Hono } from 'hono'
import { postUploadDocumentHandler } from '../routes'

export const uploadDocumentHandler = new Hono().post(
  '/uploadDocument',
  postUploadDocumentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
