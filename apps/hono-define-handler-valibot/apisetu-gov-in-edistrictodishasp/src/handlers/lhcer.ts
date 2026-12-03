import { Hono } from 'hono'
import { postLhcerCertificateHandler } from '../routes'

export const lhcerHandler = new Hono().post(
  '/lhcer/certificate',
  postLhcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
