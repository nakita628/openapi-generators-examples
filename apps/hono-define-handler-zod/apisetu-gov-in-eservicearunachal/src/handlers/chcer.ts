import { Hono } from 'hono'
import { postChcerCertificateHandler } from '../routes'

export const chcerHandler = new Hono().post(
  '/chcer/certificate',
  postChcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
