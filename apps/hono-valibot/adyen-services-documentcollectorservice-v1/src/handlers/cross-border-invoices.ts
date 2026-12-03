import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DocumentUploadRequestSchema } from '../components'

export const crossBorderInvoicesHandler = new Hono().post(
  '/crossBorderInvoices',
  sValidator('form', DocumentUploadRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
