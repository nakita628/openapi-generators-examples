import { Hono } from 'hono'
import { postSrcerCertificateHandler } from '../routes'

export const srcerHandler = new Hono().post(
  '/srcer/certificate',
  postSrcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
