import { Hono } from 'hono'
import { postArcmwCertificateHandler } from '../routes'

export const arcmwHandler = new Hono().post(
  '/arcmw/certificate',
  postArcmwCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
