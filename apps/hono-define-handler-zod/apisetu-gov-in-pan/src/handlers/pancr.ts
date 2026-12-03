import { Hono } from 'hono'
import { postPancrCertificateHandler } from '../routes'

export const pancrHandler = new Hono().post(
  '/pancr/certificate',
  postPancrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
