import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputQRCodeSchema } from '../components'

export const generateQrCodeHandler = new Hono().post(
  '/GenerateQRCode',
  sValidator('json', Schema.toStandardSchemaV1(InputQRCodeSchema)),
  (c) => { throw new Error('Not implemented') },
)
