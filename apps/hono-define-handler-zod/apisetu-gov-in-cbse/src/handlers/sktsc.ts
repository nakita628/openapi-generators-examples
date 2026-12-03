import { Hono } from 'hono'
import { postSktscCertificateHandler } from '../routes'

export const sktscHandler = new Hono().post(
  '/sktsc/certificate',
  postSktscCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
