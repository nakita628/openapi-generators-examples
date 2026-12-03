import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SslSslUpdatePayloadSchema } from '../components'

export const sslHandler = new Hono()
  .get('/ssl', (c) => { throw new Error('Not implemented') })
  .put('/ssl', tbValidator('json', SslSslUpdatePayloadSchema), (c) => { throw new Error('Not implemented') })
