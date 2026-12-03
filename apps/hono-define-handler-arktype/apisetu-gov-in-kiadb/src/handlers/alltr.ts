import { Hono } from 'hono'
import { postAlltrCertificateHandler } from '../routes'

export const alltrHandler = new Hono().post(
  '/alltr/certificate',
  postAlltrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
