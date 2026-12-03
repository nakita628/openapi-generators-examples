import { Hono } from 'hono'
import { postSecerCertificateHandler } from '../routes'

export const secerHandler = new Hono().post(
  '/secer/certificate',
  postSecerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
