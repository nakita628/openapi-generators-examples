import { Hono } from 'hono'
import { postTwipcCertificateHandler } from '../routes'

export const twipcHandler = new Hono().post(
  '/twipc/certificate',
  postTwipcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
