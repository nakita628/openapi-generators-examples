import { Hono } from 'hono'
import { postSocerCertificateHandler } from '../routes'

export const socerHandler = new Hono().post(
  '/socer/certificate',
  postSocerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
