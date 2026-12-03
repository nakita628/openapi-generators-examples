import { Hono } from 'hono'
import { postDmcerCertificateHandler } from '../routes'

export const dmcerHandler = new Hono().post(
  '/dmcer/certificate',
  postDmcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
