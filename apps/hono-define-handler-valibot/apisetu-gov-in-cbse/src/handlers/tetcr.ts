import { Hono } from 'hono'
import { postTetcrCertificateHandler } from '../routes'

export const tetcrHandler = new Hono().post(
  '/tetcr/certificate',
  postTetcrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
