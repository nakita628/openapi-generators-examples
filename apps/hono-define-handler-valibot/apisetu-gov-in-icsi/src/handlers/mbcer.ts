import { Hono } from 'hono'
import { postMbcerCertificateHandler } from '../routes'

export const mbcerHandler = new Hono().post(
  '/mbcer/certificate',
  postMbcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
