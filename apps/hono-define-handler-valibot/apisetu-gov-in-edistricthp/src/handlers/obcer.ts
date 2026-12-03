import { Hono } from 'hono'
import { postObcerCertificateHandler } from '../routes'

export const obcerHandler = new Hono().post(
  '/obcer/certificate',
  postObcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
