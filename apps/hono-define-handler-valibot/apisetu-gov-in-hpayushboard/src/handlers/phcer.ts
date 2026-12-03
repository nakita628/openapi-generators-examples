import { Hono } from 'hono'
import { postPhcerCertificateHandler } from '../routes'

export const phcerHandler = new Hono().post(
  '/phcer/certificate',
  postPhcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
