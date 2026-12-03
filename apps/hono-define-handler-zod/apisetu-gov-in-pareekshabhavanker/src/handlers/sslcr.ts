import { Hono } from 'hono'
import { postSslcrCertificateHandler } from '../routes'

export const sslcrHandler = new Hono().post(
  '/sslcr/certificate',
  postSslcrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
