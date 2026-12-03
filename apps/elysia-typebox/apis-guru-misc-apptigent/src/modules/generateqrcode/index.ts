import { Elysia, t } from 'elysia'
import { InputQRCodeSchema } from '../../components/schemas'
import { GenerateqrcodeModel } from './model'

export const generateqrcode = new Elysia()
  .model({ InputQRCode: InputQRCodeSchema })
  .post('/GenerateQRCode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputQRCode',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Files - Generate QR code',
      description: 'Generate a QR code image',
      operationId: 'GenerateQRCode',
    },
  })
