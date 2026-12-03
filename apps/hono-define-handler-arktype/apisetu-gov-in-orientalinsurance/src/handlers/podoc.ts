import { Hono } from 'hono'
import { postPodocCertificateHandler } from '../routes'

export const podocHandler = new Hono().post(
  '/podoc/certificate',
  postPodocCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
