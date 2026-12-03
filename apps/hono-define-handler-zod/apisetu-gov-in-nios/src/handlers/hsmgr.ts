import { Hono } from 'hono'
import { postHsmgrCertificateHandler } from '../routes'

export const hsmgrHandler = new Hono().post(
  '/hsmgr/certificate',
  postHsmgrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
