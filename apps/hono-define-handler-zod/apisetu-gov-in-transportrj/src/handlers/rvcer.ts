import { Hono } from 'hono'
import { postRvcerCertificateHandler } from '../routes'

export const rvcerHandler = new Hono().post(
  '/rvcer/certificate',
  postRvcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
