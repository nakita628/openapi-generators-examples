import { Hono } from 'hono'
import { postOtcerCertificateHandler } from '../routes'

export const otcerHandler = new Hono().post(
  '/otcer/certificate',
  postOtcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
