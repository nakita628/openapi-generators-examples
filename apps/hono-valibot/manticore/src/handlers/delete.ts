import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeleteDocumentRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  sValidator('json', DeleteDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
