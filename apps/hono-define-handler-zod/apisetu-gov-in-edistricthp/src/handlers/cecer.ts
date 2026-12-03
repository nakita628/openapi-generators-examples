import { Hono } from 'hono'
import { postCecerCertificateHandler } from '../routes'

export const cecerHandler = new Hono().post(
  '/cecer/certificate',
  postCecerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
