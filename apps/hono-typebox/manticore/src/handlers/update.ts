import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpdateDocumentRequestSchema } from '../components'

export const updateHandler = new Hono().post(
  '/update',
  tbValidator('json', UpdateDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
