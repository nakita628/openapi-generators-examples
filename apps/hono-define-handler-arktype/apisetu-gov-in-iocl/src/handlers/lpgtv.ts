import { Hono } from 'hono'
import { postLpgtvCertificateHandler } from '../routes'

export const lpgtvHandler = new Hono().post(
  '/lpgtv/certificate',
  postLpgtvCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
