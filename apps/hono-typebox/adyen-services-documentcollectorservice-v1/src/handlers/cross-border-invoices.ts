import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DocumentUploadRequestSchema } from '../components'

export const crossBorderInvoicesHandler = new Hono().post(
  '/crossBorderInvoices',
  tbValidator('form', DocumentUploadRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
