import { Hono } from 'hono'
import { postNrcerCertificateHandler } from '../routes'

export const nrcerHandler = new Hono().post(
  '/nrcer/certificate',
  postNrcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
