import { Hono } from 'hono'
import { postAlsblCertificateHandler } from '../routes'

export const alsblHandler = new Hono().post(
  '/alsbl/certificate',
  postAlsblCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
