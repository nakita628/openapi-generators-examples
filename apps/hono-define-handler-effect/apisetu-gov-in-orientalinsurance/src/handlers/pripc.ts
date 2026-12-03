import { Hono } from 'hono'
import { postPripcCertificateHandler } from '../routes'

export const pripcHandler = new Hono().post(
  '/pripc/certificate',
  postPripcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
