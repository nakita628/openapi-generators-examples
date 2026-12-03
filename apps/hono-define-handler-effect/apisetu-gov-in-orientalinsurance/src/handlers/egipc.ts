import { Hono } from 'hono'
import { postEgipcCertificateHandler } from '../routes'

export const egipcHandler = new Hono().post(
  '/egipc/certificate',
  postEgipcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
