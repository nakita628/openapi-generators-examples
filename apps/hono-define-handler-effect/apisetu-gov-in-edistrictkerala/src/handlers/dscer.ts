import { Hono } from 'hono'
import { postDscerCertificateHandler } from '../routes'

export const dscerHandler = new Hono().post(
  '/dscer/certificate',
  postDscerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
