import { Hono } from 'hono'
import { postIticrCertificateHandler } from '../routes'

export const iticrHandler = new Hono().post(
  '/iticr/certificate',
  postIticrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
