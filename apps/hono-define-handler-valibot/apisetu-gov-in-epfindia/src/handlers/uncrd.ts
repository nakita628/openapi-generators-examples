import { Hono } from 'hono'
import { postUncrdCertificateHandler } from '../routes'

export const uncrdHandler = new Hono().post(
  '/uncrd/certificate',
  postUncrdCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
