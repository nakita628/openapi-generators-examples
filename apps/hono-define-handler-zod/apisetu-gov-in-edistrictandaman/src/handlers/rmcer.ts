import { Hono } from 'hono'
import { postRmcerCertificateHandler } from '../routes'

export const rmcerHandler = new Hono().post(
  '/rmcer/certificate',
  postRmcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
