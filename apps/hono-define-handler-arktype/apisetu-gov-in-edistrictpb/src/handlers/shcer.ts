import { Hono } from 'hono'
import { postShcerCertificateHandler } from '../routes'

export const shcerHandler = new Hono().post(
  '/shcer/certificate',
  postShcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
