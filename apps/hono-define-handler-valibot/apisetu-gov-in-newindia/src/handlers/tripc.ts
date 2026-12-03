import { Hono } from 'hono'
import { postTripcCertificateHandler } from '../routes'

export const tripcHandler = new Hono().post(
  '/tripc/certificate',
  postTripcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
