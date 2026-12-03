import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SslSslUpdatePayloadSchema } from '../components'

export const sslHandler = new Hono()
  .get('/ssl', (c) => { throw new Error('Not implemented') })
  .put('/ssl', sValidator('json', SslSslUpdatePayloadSchema), (c) => { throw new Error('Not implemented') })
