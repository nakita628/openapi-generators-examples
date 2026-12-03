import { Hono } from 'hono'
import { postMiipcCertificateHandler } from '../routes'

export const miipcHandler = new Hono().post(
  '/miipc/certificate',
  postMiipcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
