import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InsertDocumentRequestSchema } from '../components'

export const replaceHandler = new Hono().post(
  '/replace',
  tbValidator('json', InsertDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
