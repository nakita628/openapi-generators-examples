import { Hono } from 'hono'
import { postRitinCertificateHandler } from '../routes'

export const ritinHandler = new Hono().post(
  '/ritin/certificate',
  postRitinCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
