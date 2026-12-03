import { Hono } from 'hono'
import { postCripcCertificateHandler } from '../routes'

export const cripcHandler = new Hono().post(
  '/cripc/certificate',
  postCripcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
