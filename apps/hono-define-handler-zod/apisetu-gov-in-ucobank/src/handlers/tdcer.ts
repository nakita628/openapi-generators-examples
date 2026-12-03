import { Hono } from 'hono'
import { postTdcerCertificateHandler } from '../routes'

export const tdcerHandler = new Hono().post(
  '/tdcer/certificate',
  postTdcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
