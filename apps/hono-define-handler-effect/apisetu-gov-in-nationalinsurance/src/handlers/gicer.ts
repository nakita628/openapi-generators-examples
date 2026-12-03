import { Hono } from 'hono'
import { postGicerCertificateHandler } from '../routes'

export const gicerHandler = new Hono().post(
  '/gicer/certificate',
  postGicerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
