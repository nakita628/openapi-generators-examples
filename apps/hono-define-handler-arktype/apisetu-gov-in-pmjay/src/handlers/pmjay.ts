import { Hono } from 'hono'
import { postPmjayCertificateHandler } from '../routes'

export const pmjayHandler = new Hono().post(
  '/pmjay/certificate',
  postPmjayCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
