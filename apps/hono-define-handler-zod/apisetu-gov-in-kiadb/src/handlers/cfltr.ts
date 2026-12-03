import { Hono } from 'hono'
import { postCfltrCertificateHandler } from '../routes'

export const cfltrHandler = new Hono().post(
  '/cfltr/certificate',
  postCfltrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
