import { Hono } from 'hono'
import { postSicerCertificateHandler } from '../routes'

export const sicerHandler = new Hono().post(
  '/sicer/certificate',
  postSicerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
