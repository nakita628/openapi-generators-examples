import { Hono } from 'hono'
import { postIgcerCertificateHandler } from '../routes'

export const igcerHandler = new Hono().post(
  '/igcer/certificate',
  postIgcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
