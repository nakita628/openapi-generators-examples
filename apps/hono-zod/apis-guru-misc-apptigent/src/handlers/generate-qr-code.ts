import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputQRCodeSchema } from '../components'

export const generateQrCodeHandler = new Hono().post(
  '/GenerateQRCode',
  sValidator('json', InputQRCodeSchema),
  (c) => { throw new Error('Not implemented') },
)
