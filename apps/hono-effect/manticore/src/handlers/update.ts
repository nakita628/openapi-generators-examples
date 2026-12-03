import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateDocumentRequestSchema } from '../components'

export const updateHandler = new Hono().post(
  '/update',
  sValidator('json', Schema.toStandardSchemaV1(UpdateDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
