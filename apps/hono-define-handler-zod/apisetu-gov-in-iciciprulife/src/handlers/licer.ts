import { Hono } from 'hono'
import { postLicerCertificateHandler } from '../routes'

export const licerHandler = new Hono().post(
  '/licer/certificate',
  postLicerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
