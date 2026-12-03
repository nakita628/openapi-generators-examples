import { Hono } from 'hono'
import { postClcerCertificateHandler } from '../routes'

export const clcerHandler = new Hono().post(
  '/clcer/certificate',
  postClcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
