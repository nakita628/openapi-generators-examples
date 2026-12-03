import { Elysia, t } from 'elysia'
import { BarcodeModel } from './model'

export const barcode = new Elysia()
  .post('/barcode/decode', ({ body }) => { throw new Error('Not implemented') }, {
    body: BarcodeModel.postBarcodeDecodeBody,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Barcode'],
      description: 'Decode a Barcode image and return the cotents if successful',
      operationId: 'postBarcodeDecode',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/barcode/decode/types', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Barcode'],
      description: 'Get the supported barcode types for the decoding process.',
      operationId: 'getBarcodeDecodeTypes',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/barcode/encode', ({ query }) => { throw new Error('Not implemented') }, {
    query: BarcodeModel.getBarcodeEncodeQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Barcode'],
      description: 'Get a Bar Code image for the given barcode number',
      operationId: 'getBarcodeEncode',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
  .get('/barcode/encode/types', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Barcode'],
      description: 'Get the supported barcode types for encoding / image generation.',
      operationId: 'getBarcodeEncodeTypes',
      security: [{ 'X-Fungenerators-Api-Secret': [] }],
    },
  })
