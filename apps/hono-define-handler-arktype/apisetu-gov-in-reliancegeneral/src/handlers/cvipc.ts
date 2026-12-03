import { Hono } from 'hono'
import { postCvipcCertificateHandler } from '../routes'

export const cvipcHandler = new Hono().post(
  '/cvipc/certificate',
  postCvipcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
