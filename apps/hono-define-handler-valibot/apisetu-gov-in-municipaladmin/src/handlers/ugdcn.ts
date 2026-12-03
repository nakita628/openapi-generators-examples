import { Hono } from 'hono'
import { postUgdcnCertificateHandler } from '../routes'

export const ugdcnHandler = new Hono().post(
  '/ugdcn/certificate',
  postUgdcnCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
