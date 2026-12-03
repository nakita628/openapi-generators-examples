import { Hono } from 'hono'
import { postImcerCertificateHandler } from '../routes'

export const imcerHandler = new Hono().post(
  '/imcer/certificate',
  postImcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
