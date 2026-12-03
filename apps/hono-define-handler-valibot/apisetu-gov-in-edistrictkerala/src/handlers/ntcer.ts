import { Hono } from 'hono'
import { postNtcerCertificateHandler } from '../routes'

export const ntcerHandler = new Hono().post(
  '/ntcer/certificate',
  postNtcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
