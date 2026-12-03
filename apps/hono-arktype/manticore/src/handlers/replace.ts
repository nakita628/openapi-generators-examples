import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InsertDocumentRequestSchema } from '../components'

export const replaceHandler = new Hono().post(
  '/replace',
  sValidator('json', InsertDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
