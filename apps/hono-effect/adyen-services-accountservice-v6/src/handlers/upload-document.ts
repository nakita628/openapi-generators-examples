import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UploadDocumentRequestSchema } from '../components'

export const uploadDocumentHandler = new Hono().post(
  '/uploadDocument',
  sValidator('json', Schema.toStandardSchemaV1(UploadDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
