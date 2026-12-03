import { Hono } from 'hono'
import { postHscerCertificateHandler } from '../routes'

export const hscerHandler = new Hono().post(
  '/hscer/certificate',
  postHscerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
