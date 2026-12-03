import { Hono } from 'hono'
import { postGovidCertificateHandler } from '../routes'

export const govidHandler = new Hono().post(
  '/govid/certificate',
  postGovidCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
