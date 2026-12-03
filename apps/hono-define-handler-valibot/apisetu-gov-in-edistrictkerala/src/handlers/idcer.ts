import { Hono } from 'hono'
import { postIdcerCertificateHandler } from '../routes'

export const idcerHandler = new Hono().post(
  '/idcer/certificate',
  postIdcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
