import { Hono } from 'hono'
import { postHmipcCertificateHandler } from '../routes'

export const hmipcHandler = new Hono().post(
  '/hmipc/certificate',
  postHmipcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
