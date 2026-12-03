import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DocumentFieldDetectionRequestSchema } from '../components'

export const documentHandler = new Hono().post(
  '/document/detect_fields',
  sValidator('json', Schema.toStandardSchemaV1(DocumentFieldDetectionRequestSchema)),
  sValidator('form', Schema.toStandardSchemaV1(DocumentFieldDetectionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
