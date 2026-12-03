import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetUploadedDocumentsRequestSchema } from '../components'

export const getUploadedDocumentsHandler = new Hono().post(
  '/getUploadedDocuments',
  sValidator('json', Schema.toStandardSchemaV1(GetUploadedDocumentsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
