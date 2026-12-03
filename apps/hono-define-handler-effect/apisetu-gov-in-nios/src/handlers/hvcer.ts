import { Hono } from 'hono'
import { postHvcerCertificateHandler } from '../routes'

export const hvcerHandler = new Hono().post(
  '/hvcer/certificate',
  postHvcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
