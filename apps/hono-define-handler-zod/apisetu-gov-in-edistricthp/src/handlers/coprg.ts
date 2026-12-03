import { Hono } from 'hono'
import { postCoprgCertificateHandler } from '../routes'

export const coprgHandler = new Hono().post(
  '/coprg/certificate',
  postCoprgCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
