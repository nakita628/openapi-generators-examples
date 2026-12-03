import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UploadDocumentRequestSchema } from '../components'

export const uploadDocumentHandler = new Hono().post(
  '/uploadDocument',
  sValidator('json', UploadDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
