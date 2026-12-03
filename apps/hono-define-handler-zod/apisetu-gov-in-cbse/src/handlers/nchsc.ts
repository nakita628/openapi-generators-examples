import { Hono } from 'hono'
import { postNchscCertificateHandler } from '../routes'

export const nchscHandler = new Hono().post(
  '/nchsc/certificate',
  postNchscCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
