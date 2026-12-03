import { Hono } from 'hono'
import { postSlcerCertificateHandler } from '../routes'

export const slcerHandler = new Hono().post(
  '/slcer/certificate',
  postSlcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
