import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UpdateDocumentRequestSchema } from '../components'

export const updateHandler = new Hono().post(
  '/update',
  sValidator('json', UpdateDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
