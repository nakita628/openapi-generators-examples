import { Hono } from 'hono'
import { postBpcerCertificateHandler } from '../routes'

export const bpcerHandler = new Hono().post(
  '/bpcer/certificate',
  postBpcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
