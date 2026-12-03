import { Hono } from 'hono'
import { postRegriiCertificateHandler } from '../routes'

export const regriiHandler = new Hono().post(
  '/regrii/certificate',
  postRegriiCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
