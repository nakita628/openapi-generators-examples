import { Hono } from 'hono'
import { postRfcerCertificateHandler } from '../routes'

export const rfcerHandler = new Hono().post(
  '/rfcer/certificate',
  postRfcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
