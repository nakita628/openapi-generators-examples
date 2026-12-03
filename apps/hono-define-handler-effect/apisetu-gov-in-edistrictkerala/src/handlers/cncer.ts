import { Hono } from 'hono'
import { postCncerCertificateHandler } from '../routes'

export const cncerHandler = new Hono().post(
  '/cncer/certificate',
  postCncerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
