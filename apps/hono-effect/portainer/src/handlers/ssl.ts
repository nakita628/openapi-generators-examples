import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SslSslUpdatePayloadSchema } from '../components'

export const sslHandler = new Hono()
  .get('/ssl', (c) => { throw new Error('Not implemented') })
  .put('/ssl', sValidator('json', Schema.toStandardSchemaV1(SslSslUpdatePayloadSchema)), (c) => { throw new Error('Not implemented') })
