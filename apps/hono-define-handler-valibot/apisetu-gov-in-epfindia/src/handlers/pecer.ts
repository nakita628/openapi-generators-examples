import { Hono } from 'hono'
import { postPecerCertificateHandler } from '../routes'

export const pecerHandler = new Hono().post(
  '/pecer/certificate',
  postPecerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
