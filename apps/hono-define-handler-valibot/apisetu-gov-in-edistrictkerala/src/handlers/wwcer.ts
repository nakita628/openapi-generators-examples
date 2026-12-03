import { Hono } from 'hono'
import { postWwcerCertificateHandler } from '../routes'

export const wwcerHandler = new Hono().post(
  '/wwcer/certificate',
  postWwcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
