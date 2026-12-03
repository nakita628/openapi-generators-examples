import { Hono } from 'hono'
import { postVochseCertificateHandler } from '../routes'

export const vochseHandler = new Hono().post(
  '/vochse/certificate',
  postVochseCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
