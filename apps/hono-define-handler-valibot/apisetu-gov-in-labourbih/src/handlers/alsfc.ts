import { Hono } from 'hono'
import { postAlsfcCertificateHandler } from '../routes'

export const alsfcHandler = new Hono().post(
  '/alsfc/certificate',
  postAlsfcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
