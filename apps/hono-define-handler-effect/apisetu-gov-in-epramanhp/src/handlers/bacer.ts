import { Hono } from 'hono'
import { postBacerCertificateHandler } from '../routes'

export const bacerHandler = new Hono().post(
  '/bacer/certificate',
  postBacerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
