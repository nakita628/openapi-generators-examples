import { Hono } from 'hono'
import { postKeysAndCertificateHandler } from '../routes'

export const keysAndCertificateHandler = new Hono().post(
  '/keys-and-certificate',
  postKeysAndCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
