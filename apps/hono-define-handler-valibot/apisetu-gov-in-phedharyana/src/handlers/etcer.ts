import { Hono } from 'hono'
import { postEtcerCertificateHandler } from '../routes'

export const etcerHandler = new Hono().post(
  '/etcer/certificate',
  postEtcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
