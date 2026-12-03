import { Hono } from 'hono'
import { postDtcerCertificateHandler } from '../routes'

export const dtcerHandler = new Hono().post(
  '/dtcer/certificate',
  postDtcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
