import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DocumentUploadRequestSchema } from '../components'

export const crossBorderInvoicesHandler = new Hono().post(
  '/crossBorderInvoices',
  sValidator('form', Schema.toStandardSchemaV1(DocumentUploadRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
