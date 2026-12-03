import { Hono } from 'hono'
import { postPrfndCertificateHandler } from '../routes'

export const prfndHandler = new Hono().post(
  '/prfnd/certificate',
  postPrfndCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
