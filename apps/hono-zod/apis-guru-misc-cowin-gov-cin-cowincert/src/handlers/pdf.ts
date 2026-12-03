import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CertificateRequestSchema } from '../components'

export const pdfHandler = new Hono().post(
  '/pdf/certificate',
  sValidator('json', CertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
