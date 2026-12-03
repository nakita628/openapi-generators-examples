import { Hono } from 'hono'
import { postRatcrCertificateHandler } from '../routes'

export const ratcrHandler = new Hono().post(
  '/ratcr/certificate',
  postRatcrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
