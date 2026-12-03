import { Hono } from 'hono'
import { postCvcerCertificateHandler } from '../routes'

export const cvcerHandler = new Hono().post(
  '/cvcer/certificate',
  postCvcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
