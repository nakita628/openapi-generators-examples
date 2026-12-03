import { Hono } from 'hono'
import { postMpkbyCertificateHandler } from '../routes'

export const mpkbyHandler = new Hono().post(
  '/mpkby/certificate',
  postMpkbyCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
