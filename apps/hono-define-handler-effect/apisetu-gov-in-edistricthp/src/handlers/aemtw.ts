import { Hono } from 'hono'
import { postAemtwCertificateHandler } from '../routes'

export const aemtwHandler = new Hono().post(
  '/aemtw/certificate',
  postAemtwCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
