import { Hono } from 'hono'
import { postLpgsvCertificateHandler } from '../routes'

export const lpgsvHandler = new Hono().post(
  '/lpgsv/certificate',
  postLpgsvCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
