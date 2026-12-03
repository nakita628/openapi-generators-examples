import { Hono } from 'hono'
import { postSpcerCertificateHandler } from '../routes'

export const spcerHandler = new Hono().post(
  '/spcer/certificate',
  postSpcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
