import { Hono } from 'hono'
import { postIlpmtCertificateHandler } from '../routes'

export const ilpmtHandler = new Hono().post(
  '/ilpmt/certificate',
  postIlpmtCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
