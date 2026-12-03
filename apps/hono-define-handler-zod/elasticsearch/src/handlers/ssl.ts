import { Hono } from 'hono'
import { getSslCertificatesHandler } from '../routes'

export const sslHandler = new Hono().get(
  '/_ssl/certificates',
  getSslCertificatesHandler(async (c) => { throw new Error('Not implemented') }),
)
