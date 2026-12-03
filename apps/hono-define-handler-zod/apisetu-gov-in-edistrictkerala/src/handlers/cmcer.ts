import { Hono } from 'hono'
import { postCmcerCertificateHandler } from '../routes'

export const cmcerHandler = new Hono().post(
  '/cmcer/certificate',
  postCmcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
