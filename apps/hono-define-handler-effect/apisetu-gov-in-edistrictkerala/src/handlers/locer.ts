import { Hono } from 'hono'
import { postLocerCertificateHandler } from '../routes'

export const locerHandler = new Hono().post(
  '/locer/certificate',
  postLocerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
