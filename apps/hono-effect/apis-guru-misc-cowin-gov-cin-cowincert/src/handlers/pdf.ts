import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CertificateRequestSchema } from '../components'

export const pdfHandler = new Hono().post(
  '/pdf/certificate',
  sValidator('json', Schema.toStandardSchemaV1(CertificateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
