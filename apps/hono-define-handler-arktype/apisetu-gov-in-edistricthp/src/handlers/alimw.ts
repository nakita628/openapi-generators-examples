import { Hono } from 'hono'
import { postAlimwCertificateHandler } from '../routes'

export const alimwHandler = new Hono().post(
  '/alimw/certificate',
  postAlimwCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
