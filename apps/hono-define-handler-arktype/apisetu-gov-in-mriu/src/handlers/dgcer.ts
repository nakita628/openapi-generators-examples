import { Hono } from 'hono'
import { postDgcerCertificateHandler } from '../routes'

export const dgcerHandler = new Hono().post(
  '/dgcer/certificate',
  postDgcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
