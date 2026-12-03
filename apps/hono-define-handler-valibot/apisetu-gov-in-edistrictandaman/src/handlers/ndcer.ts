import { Hono } from 'hono'
import { postNdcerCertificateHandler } from '../routes'

export const ndcerHandler = new Hono().post(
  '/ndcer/certificate',
  postNdcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
