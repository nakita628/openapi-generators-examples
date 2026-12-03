import { Elysia, t } from 'elysia'
import { QrModel } from './model'

export const qr = new Elysia()
  .get('/qr', ({ query }) => { throw new Error('Not implemented') }, {
    query: QrModel.getQrQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Generate a QR code (GET)',
      description: 'Generate a QR code based on the provided parameters.',
      operationId: 'getQr',
    },
  })
  .post('/qr', ({ body }) => { throw new Error('Not implemented') }, {
    body: QrModel.postQrBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Generate a QR code (POST)',
      description: 'Generate a QR code based on the provided configuration in the request body.',
      operationId: 'postQr',
    },
  })
