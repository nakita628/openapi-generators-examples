import { Hono } from 'hono'
import { postNsescCertificateHandler } from '../routes'

export const nsescHandler = new Hono().post(
  '/nsesc/certificate',
  postNsescCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
