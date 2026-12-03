import { Hono } from 'hono'
import { postErcerCertificateHandler } from '../routes'

export const ercerHandler = new Hono().post(
  '/ercer/certificate',
  postErcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
