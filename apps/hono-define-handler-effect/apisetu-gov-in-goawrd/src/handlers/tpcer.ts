import { Hono } from 'hono'
import { postTpcerCertificateHandler } from '../routes'

export const tpcerHandler = new Hono().post(
  '/tpcer/certificate',
  postTpcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
