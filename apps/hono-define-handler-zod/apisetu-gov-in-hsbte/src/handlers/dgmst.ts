import { Hono } from 'hono'
import { postDgmstCertificateHandler } from '../routes'

export const dgmstHandler = new Hono().post(
  '/dgmst/certificate',
  postDgmstCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
