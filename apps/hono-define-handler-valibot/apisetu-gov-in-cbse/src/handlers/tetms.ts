import { Hono } from 'hono'
import { postTetmsCertificateHandler } from '../routes'

export const tetmsHandler = new Hono().post(
  '/tetms/certificate',
  postTetmsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
