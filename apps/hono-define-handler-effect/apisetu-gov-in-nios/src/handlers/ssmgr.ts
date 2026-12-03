import { Hono } from 'hono'
import { postSsmgrCertificateHandler } from '../routes'

export const ssmgrHandler = new Hono().post(
  '/ssmgr/certificate',
  postSsmgrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
