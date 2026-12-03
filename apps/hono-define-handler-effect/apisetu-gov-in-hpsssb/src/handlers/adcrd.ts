import { Hono } from 'hono'
import { postAdcrdCertificateHandler } from '../routes'

export const adcrdHandler = new Hono().post(
  '/adcrd/certificate',
  postAdcrdCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
