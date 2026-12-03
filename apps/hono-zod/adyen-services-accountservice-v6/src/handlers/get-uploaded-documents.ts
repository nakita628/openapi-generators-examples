import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetUploadedDocumentsRequestSchema } from '../components'

export const getUploadedDocumentsHandler = new Hono().post(
  '/getUploadedDocuments',
  sValidator('json', GetUploadedDocumentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
