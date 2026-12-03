import { Hono } from 'hono'
import { postSkcerCertificateHandler } from '../routes'

export const skcerHandler = new Hono().post(
  '/skcer/certificate',
  postSkcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
