import { Hono } from 'hono'
import { postHlipcCertificateHandler } from '../routes'

export const hlipcHandler = new Hono().post(
  '/hlipc/certificate',
  postHlipcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
