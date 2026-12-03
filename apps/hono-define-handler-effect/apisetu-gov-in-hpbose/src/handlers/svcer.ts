import { Hono } from 'hono'
import { postSvcerCertificateHandler } from '../routes'

export const svcerHandler = new Hono().post(
  '/svcer/certificate',
  postSvcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
