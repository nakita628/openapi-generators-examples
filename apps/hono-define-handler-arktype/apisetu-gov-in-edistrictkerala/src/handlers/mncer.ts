import { Hono } from 'hono'
import { postMncerCertificateHandler } from '../routes'

export const mncerHandler = new Hono().post(
  '/mncer/certificate',
  postMncerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
