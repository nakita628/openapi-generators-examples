import { Hono } from 'hono'
import { postSslcsCertificateHandler } from '../routes'

export const sslcsHandler = new Hono().post(
  '/sslcs/certificate',
  postSslcsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
