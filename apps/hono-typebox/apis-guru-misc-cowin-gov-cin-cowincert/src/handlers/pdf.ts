import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CertificateRequestSchema } from '../components'

export const pdfHandler = new Hono().post(
  '/pdf/certificate',
  tbValidator('json', CertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
