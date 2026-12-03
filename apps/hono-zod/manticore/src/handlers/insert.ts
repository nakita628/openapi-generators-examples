import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InsertDocumentRequestSchema } from '../components'

export const insertHandler = new Hono().post(
  '/insert',
  sValidator('json', InsertDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
