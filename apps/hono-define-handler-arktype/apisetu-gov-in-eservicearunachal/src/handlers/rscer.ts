import { Hono } from 'hono'
import { postRscerCertificateHandler } from '../routes'

export const rscerHandler = new Hono().post(
  '/rscer/certificate',
  postRscerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
