import { Hono } from 'hono'
import { postMrcerCertificateHandler } from '../routes'

export const mrcerHandler = new Hono().post(
  '/mrcer/certificate',
  postMrcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
