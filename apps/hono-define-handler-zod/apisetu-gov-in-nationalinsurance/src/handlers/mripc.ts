import { Hono } from 'hono'
import { postMripcCertificateHandler } from '../routes'

export const mripcHandler = new Hono().post(
  '/mripc/certificate',
  postMripcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
