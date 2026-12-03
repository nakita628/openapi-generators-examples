import { Hono } from 'hono'
import { postIncerCertificateHandler } from '../routes'

export const incerHandler = new Hono().post(
  '/incer/certificate',
  postIncerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
