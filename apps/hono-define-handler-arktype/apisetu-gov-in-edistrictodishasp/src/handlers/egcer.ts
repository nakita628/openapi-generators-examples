import { Hono } from 'hono'
import { postEgcerCertificateHandler } from '../routes'

export const egcerHandler = new Hono().post(
  '/egcer/certificate',
  postEgcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
