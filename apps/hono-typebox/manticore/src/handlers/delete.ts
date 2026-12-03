import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeleteDocumentRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  tbValidator('json', DeleteDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
