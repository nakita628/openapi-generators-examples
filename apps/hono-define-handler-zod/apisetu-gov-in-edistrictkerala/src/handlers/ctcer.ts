import { Hono } from 'hono'
import { postCtcerCertificateHandler } from '../routes'

export const ctcerHandler = new Hono().post(
  '/ctcer/certificate',
  postCtcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
