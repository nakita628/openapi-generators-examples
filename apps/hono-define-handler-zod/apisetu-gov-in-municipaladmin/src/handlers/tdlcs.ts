import { Hono } from 'hono'
import { postTdlcsCertificateHandler } from '../routes'

export const tdlcsHandler = new Hono().post(
  '/tdlcs/certificate',
  postTdlcsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
