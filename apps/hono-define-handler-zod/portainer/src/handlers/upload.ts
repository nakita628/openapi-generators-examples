import { Hono } from 'hono'
import { postUploadTlsCertificateHandler } from '../routes'

export const uploadHandler = new Hono().post(
  '/upload/tls/:certificate',
  postUploadTlsCertificateHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
)
