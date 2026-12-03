import { Hono } from 'hono'
import { postApmclCertificateHandler } from '../routes'

export const apmclHandler = new Hono().post(
  '/apmcl/certificate',
  postApmclCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
