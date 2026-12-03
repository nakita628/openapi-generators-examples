import { Hono } from 'hono'
import { postLfcerCertificateHandler } from '../routes'

export const lfcerHandler = new Hono().post(
  '/lfcer/certificate',
  postLfcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
