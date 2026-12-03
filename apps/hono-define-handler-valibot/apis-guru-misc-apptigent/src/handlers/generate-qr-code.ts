import { Hono } from 'hono'
import { postGenerateQRCodeHandler } from '../routes'

export const generateQrCodeHandler = new Hono().post(
  '/GenerateQRCode',
  postGenerateQRCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
