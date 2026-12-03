import { Hono } from 'hono'
import { postDncerCertificateHandler } from '../routes'

export const dncerHandler = new Hono().post(
  '/dncer/certificate',
  postDncerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
