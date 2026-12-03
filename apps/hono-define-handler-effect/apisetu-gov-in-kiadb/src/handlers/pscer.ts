import { Hono } from 'hono'
import { postPscerCertificateHandler } from '../routes'

export const pscerHandler = new Hono().post(
  '/pscer/certificate',
  postPscerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
