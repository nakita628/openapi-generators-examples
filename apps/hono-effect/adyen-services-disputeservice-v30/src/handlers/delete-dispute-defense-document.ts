import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteDefenseDocumentRequestSchema } from '../components'

export const deleteDisputeDefenseDocumentHandler = new Hono().post(
  '/deleteDisputeDefenseDocument',
  sValidator('json', Schema.toStandardSchemaV1(DeleteDefenseDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
