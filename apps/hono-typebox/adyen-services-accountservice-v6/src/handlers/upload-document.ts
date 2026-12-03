import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UploadDocumentRequestSchema } from '../components'

export const uploadDocumentHandler = new Hono().post(
  '/uploadDocument',
  tbValidator('json', UploadDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
