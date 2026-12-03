import { Hono } from 'hono'
import { postPsprtCertificateHandler } from '../routes'

export const psprtHandler = new Hono().post(
  '/psprt/certificate',
  postPsprtCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
