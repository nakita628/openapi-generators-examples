import { Hono } from 'hono'
import { postNstscCertificateHandler } from '../routes'

export const nstscHandler = new Hono().post(
  '/nstsc/certificate',
  postNstscCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
