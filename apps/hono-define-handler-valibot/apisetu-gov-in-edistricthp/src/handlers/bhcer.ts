import { Hono } from 'hono'
import { postBhcerCertificateHandler } from '../routes'

export const bhcerHandler = new Hono().post(
  '/bhcer/certificate',
  postBhcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
