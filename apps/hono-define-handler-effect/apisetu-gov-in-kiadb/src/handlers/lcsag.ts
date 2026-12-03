import { Hono } from 'hono'
import { postLcsagCertificateHandler } from '../routes'

export const lcsagHandler = new Hono().post(
  '/lcsag/certificate',
  postLcsagCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
