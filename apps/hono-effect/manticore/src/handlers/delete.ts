import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteDocumentRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  sValidator('json', Schema.toStandardSchemaV1(DeleteDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
