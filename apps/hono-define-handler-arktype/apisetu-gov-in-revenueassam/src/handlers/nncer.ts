import { Hono } from 'hono'
import { postNncerCertificateHandler } from '../routes'

export const nncerHandler = new Hono().post(
  '/nncer/certificate',
  postNncerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
