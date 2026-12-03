import { Hono } from 'hono'
import { postBpcrdCertificateHandler } from '../routes'

export const bpcrdHandler = new Hono().post(
  '/bpcrd/certificate',
  postBpcrdCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
