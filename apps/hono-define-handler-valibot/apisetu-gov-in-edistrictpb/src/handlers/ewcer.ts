import { Hono } from 'hono'
import { postEwcerCertificateHandler } from '../routes'

export const ewcerHandler = new Hono().post(
  '/ewcer/certificate',
  postEwcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
