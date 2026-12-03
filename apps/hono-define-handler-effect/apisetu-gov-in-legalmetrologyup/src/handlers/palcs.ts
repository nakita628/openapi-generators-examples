import { Hono } from 'hono'
import { postPalcsCertificateHandler } from '../routes'

export const palcsHandler = new Hono().post(
  '/palcs/certificate',
  postPalcsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
