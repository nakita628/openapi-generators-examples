import { Hono } from 'hono'
import { postSkmstCertificateHandler } from '../routes'

export const skmstHandler = new Hono().post(
  '/skmst/certificate',
  postSkmstCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
