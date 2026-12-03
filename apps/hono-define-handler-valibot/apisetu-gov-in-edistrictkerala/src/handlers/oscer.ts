import { Hono } from 'hono'
import { postOscerCertificateHandler } from '../routes'

export const oscerHandler = new Hono().post(
  '/oscer/certificate',
  postOscerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
