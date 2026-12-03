import { Hono } from 'hono'
import { postVhtaxCertificateHandler } from '../routes'

export const vhtaxHandler = new Hono().post(
  '/vhtax/certificate',
  postVhtaxCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
