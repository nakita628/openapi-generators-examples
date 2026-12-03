import { Hono } from 'hono'
import { postSicrdCertificateHandler } from '../routes'

export const sicrdHandler = new Hono().post(
  '/sicrd/certificate',
  postSicrdCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
