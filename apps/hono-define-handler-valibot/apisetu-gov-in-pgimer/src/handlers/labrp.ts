import { Hono } from 'hono'
import { postLabrpCertificateHandler } from '../routes'

export const labrpHandler = new Hono().post(
  '/labrp/certificate',
  postLabrpCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
