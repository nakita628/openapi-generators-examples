import { Hono } from 'hono'
import { postPfdawCertificateHandler } from '../routes'

export const pfdawHandler = new Hono().post(
  '/pfdaw/certificate',
  postPfdawCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
