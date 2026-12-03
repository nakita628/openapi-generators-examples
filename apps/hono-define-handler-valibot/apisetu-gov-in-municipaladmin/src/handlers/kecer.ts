import { Hono } from 'hono'
import { postKecerCertificateHandler } from '../routes'

export const kecerHandler = new Hono().post(
  '/kecer/certificate',
  postKecerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
