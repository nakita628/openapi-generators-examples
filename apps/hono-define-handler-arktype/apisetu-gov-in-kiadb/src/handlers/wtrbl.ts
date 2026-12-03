import { Hono } from 'hono'
import { postWtrblCertificateHandler } from '../routes'

export const wtrblHandler = new Hono().post(
  '/wtrbl/certificate',
  postWtrblCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
