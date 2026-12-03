import { Hono } from 'hono'
import { postCyipcCertificateHandler } from '../routes'

export const cyipcHandler = new Hono().post(
  '/cyipc/certificate',
  postCyipcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
