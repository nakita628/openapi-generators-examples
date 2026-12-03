import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InsertDocumentRequestSchema } from '../components'

export const replaceHandler = new Hono().post(
  '/replace',
  sValidator('json', Schema.toStandardSchemaV1(InsertDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
