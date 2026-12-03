import { Hono } from 'hono'
import { postTapcnCertificateHandler } from '../routes'

export const tapcnHandler = new Hono().post(
  '/tapcn/certificate',
  postTapcnCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
