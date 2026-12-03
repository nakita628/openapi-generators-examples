import { Elysia } from 'elysia'
import { APIErrorSchema } from '../../components/schemas'
import { QrCodeModel } from './model'

export const qrCode = new Elysia()
  .model({ APIError: APIErrorSchema })
  .post('/qr-code', ({ body }) => { throw new Error('Not implemented') }, {
    body: QrCodeModel.QRCodeBody,
    response: {
      200: QrCodeModel.QRCodeResponse200,
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Imaging'],
      summary: 'QR Code',
      description: 'Generate a QR code as a PNG image',
      operationId: 'QRCode',
    },
  })
