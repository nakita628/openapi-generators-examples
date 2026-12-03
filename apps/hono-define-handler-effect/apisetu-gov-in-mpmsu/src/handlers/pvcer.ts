import { Hono } from 'hono'
import { postPvcerCertificateHandler } from '../routes'

export const pvcerHandler = new Hono().post(
  '/pvcer/certificate',
  postPvcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
