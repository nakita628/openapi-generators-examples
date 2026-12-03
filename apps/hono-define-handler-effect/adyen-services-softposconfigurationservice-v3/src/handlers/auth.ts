import { Hono } from 'hono'
import { postAuthCertificateHandler } from '../routes'

export const authHandler = new Hono().post(
  '/auth/certificate',
  postAuthCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
