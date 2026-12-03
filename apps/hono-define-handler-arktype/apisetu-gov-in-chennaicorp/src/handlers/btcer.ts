import { Hono } from 'hono'
import { postBtcerCertificateHandler } from '../routes'

export const btcerHandler = new Hono().post(
  '/btcer/certificate',
  postBtcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
