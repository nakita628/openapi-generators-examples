import { Hono } from 'hono'
import { postMicerCertificateHandler } from '../routes'

export const micerHandler = new Hono().post(
  '/micer/certificate',
  postMicerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
