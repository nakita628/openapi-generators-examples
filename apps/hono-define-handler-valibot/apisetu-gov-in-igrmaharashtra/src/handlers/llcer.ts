import { Hono } from 'hono'
import { postLlcerCertificateHandler } from '../routes'

export const llcerHandler = new Hono().post(
  '/llcer/certificate',
  postLlcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
