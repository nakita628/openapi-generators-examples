import { Hono } from 'hono'
import { postPsnocCertificateHandler } from '../routes'

export const psnocHandler = new Hono().post(
  '/psnoc/certificate',
  postPsnocCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
