import { Hono } from 'hono'
import { postRdcerCertificateHandler } from '../routes'

export const rdcerHandler = new Hono().post(
  '/rdcer/certificate',
  postRdcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
