import { Hono } from 'hono'
import { postTrcerCertificateHandler } from '../routes'

export const trcerHandler = new Hono().post(
  '/trcer/certificate',
  postTrcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
