import { Hono } from 'hono'
import { postIsoalCertificateHandler } from '../routes'

export const isoalHandler = new Hono().post(
  '/isoal/certificate',
  postIsoalCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
