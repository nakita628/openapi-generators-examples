import { Hono } from 'hono'
import { postRlcerCertificateHandler } from '../routes'

export const rlcerHandler = new Hono().post(
  '/rlcer/certificate',
  postRlcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
