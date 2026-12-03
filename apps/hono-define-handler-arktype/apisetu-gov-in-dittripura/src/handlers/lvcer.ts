import { Hono } from 'hono'
import { postLvcerCertificateHandler } from '../routes'

export const lvcerHandler = new Hono().post(
  '/lvcer/certificate',
  postLvcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
