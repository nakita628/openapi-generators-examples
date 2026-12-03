import { Hono } from 'hono'
import { postDccerCertificateHandler } from '../routes'

export const dccerHandler = new Hono().post(
  '/dccer/certificate',
  postDccerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
