import { Hono } from 'hono'
import { postMutanCertificateHandler } from '../routes'

export const mutanHandler = new Hono().post(
  '/mutan/certificate',
  postMutanCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
