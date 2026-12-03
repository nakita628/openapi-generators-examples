import { Hono } from 'hono'
import { postVhinscCertificateHandler } from '../routes'

export const vhinscHandler = new Hono().post(
  '/vhinsc/certificate',
  postVhinscCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
