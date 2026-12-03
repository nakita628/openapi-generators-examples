import { Hono } from 'hono'
import { postFmcerCertificateHandler } from '../routes'

export const fmcerHandler = new Hono().post(
  '/fmcer/certificate',
  postFmcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
