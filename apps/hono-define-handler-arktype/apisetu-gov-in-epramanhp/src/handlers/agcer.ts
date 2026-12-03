import { Hono } from 'hono'
import { postAgcerCertificateHandler } from '../routes'

export const agcerHandler = new Hono().post(
  '/agcer/certificate',
  postAgcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
