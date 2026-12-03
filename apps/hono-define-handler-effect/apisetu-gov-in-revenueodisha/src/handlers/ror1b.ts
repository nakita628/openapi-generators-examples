import { Hono } from 'hono'
import { postRor1bCertificateHandler } from '../routes'

export const ror1bHandler = new Hono().post(
  '/ror1b/certificate',
  postRor1bCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
