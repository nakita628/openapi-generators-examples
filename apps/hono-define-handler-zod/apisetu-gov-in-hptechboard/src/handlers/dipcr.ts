import { Hono } from 'hono'
import { postDipcrCertificateHandler } from '../routes'

export const dipcrHandler = new Hono().post(
  '/dipcr/certificate',
  postDipcrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
