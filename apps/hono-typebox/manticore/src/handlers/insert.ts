import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InsertDocumentRequestSchema } from '../components'

export const insertHandler = new Hono().post(
  '/insert',
  tbValidator('json', InsertDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
