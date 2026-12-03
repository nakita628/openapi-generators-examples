import { Hono } from 'hono'
import { postNtltrCertificateHandler } from '../routes'

export const ntltrHandler = new Hono().post(
  '/ntltr/certificate',
  postNtltrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
