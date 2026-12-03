import { Hono } from 'hono'
import { postRsbycCertificateHandler } from '../routes'

export const rsbycHandler = new Hono().post(
  '/rsbyc/certificate',
  postRsbycCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
