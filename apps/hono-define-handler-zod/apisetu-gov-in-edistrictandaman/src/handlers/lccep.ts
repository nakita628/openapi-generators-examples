import { Hono } from 'hono'
import { postLccepCertificateHandler } from '../routes'

export const lccepHandler = new Hono().post(
  '/lccep/certificate',
  postLccepCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
