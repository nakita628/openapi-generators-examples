import { Hono } from 'hono'
import { postFfcerCertificateHandler } from '../routes'

export const ffcerHandler = new Hono().post(
  '/ffcer/certificate',
  postFfcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
