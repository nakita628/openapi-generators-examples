import { Hono } from 'hono'
import { postCocerCertificateHandler } from '../routes'

export const cocerHandler = new Hono().post(
  '/cocer/certificate',
  postCocerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
