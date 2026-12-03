import { Hono } from 'hono'
import { postRelcsCertificateHandler } from '../routes'

export const relcsHandler = new Hono().post(
  '/relcs/certificate',
  postRelcsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
