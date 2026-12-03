import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InsertDocumentRequestSchema } from '../components'

export const insertHandler = new Hono().post(
  '/insert',
  sValidator('json', Schema.toStandardSchemaV1(InsertDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
