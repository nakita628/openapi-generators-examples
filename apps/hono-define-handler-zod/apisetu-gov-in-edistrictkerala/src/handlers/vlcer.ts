import { Hono } from 'hono'
import { postVlcerCertificateHandler } from '../routes'

export const vlcerHandler = new Hono().post(
  '/vlcer/certificate',
  postVlcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
