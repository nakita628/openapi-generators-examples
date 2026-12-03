import { Hono } from 'hono'
import { postSmcerCertificateHandler } from '../routes'

export const smcerHandler = new Hono().post(
  '/smcer/certificate',
  postSmcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
