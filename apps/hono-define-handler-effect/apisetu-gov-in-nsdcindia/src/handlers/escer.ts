import { Hono } from 'hono'
import { postEscerCertificateHandler } from '../routes'

export const escerHandler = new Hono().post(
  '/escer/certificate',
  postEscerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
