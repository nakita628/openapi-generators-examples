import { Hono } from 'hono'
import { postSkhscCertificateHandler } from '../routes'

export const skhscHandler = new Hono().post(
  '/skhsc/certificate',
  postSkhscCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
