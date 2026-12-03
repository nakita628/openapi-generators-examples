import { Hono } from 'hono'
import { postSscerCertificateHandler } from '../routes'

export const sscerHandler = new Hono().post(
  '/sscer/certificate',
  postSscerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
