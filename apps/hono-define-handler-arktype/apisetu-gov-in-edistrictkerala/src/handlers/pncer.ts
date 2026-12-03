import { Hono } from 'hono'
import { postPncerCertificateHandler } from '../routes'

export const pncerHandler = new Hono().post(
  '/pncer/certificate',
  postPncerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
