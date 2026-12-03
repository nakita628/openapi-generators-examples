import { Hono } from 'hono'
import { postApptuCertificateHandler } from '../routes'

export const apptuHandler = new Hono().post(
  '/apptu/certificate',
  postApptuCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
