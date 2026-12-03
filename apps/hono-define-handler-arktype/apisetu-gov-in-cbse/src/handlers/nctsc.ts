import { Hono } from 'hono'
import { postNctscCertificateHandler } from '../routes'

export const nctscHandler = new Hono().post(
  '/nctsc/certificate',
  postNctscCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
