import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CertificateLoadingRequestSchema } from '../components'

export const authHandler = new Hono().post(
  '/auth/certificate',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CertificateLoadingRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
