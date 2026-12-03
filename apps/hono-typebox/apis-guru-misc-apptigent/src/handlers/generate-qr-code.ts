import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputQRCodeSchema } from '../components'

export const generateQrCodeHandler = new Hono().post(
  '/GenerateQRCode',
  tbValidator('json', InputQRCodeSchema),
  (c) => { throw new Error('Not implemented') },
)
