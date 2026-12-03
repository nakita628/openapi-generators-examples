import { Hono } from 'hono'
import { postQrCodeHandler } from '../routes'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  postQrCodeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
