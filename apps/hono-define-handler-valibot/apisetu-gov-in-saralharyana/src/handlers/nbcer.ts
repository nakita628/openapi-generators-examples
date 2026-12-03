import { Hono } from 'hono'
import { postNbcerCertificateHandler } from '../routes'

export const nbcerHandler = new Hono().post(
  '/nbcer/certificate',
  postNbcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
