import { Hono } from 'hono'
import { postAecmwCertificateHandler } from '../routes'

export const aecmwHandler = new Hono().post(
  '/aecmw/certificate',
  postAecmwCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
