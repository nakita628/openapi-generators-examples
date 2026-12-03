import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetUploadedDocumentsRequestSchema } from '../components'

export const getUploadedDocumentsHandler = new Hono().post(
  '/getUploadedDocuments',
  tbValidator('json', GetUploadedDocumentsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
