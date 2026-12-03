import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CodeModel } from './model'

export const code = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/code/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: CodeModel.getProductInfoParams,
    response: { 200: CodeModel.getProductInfoResponse200, 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Product'],
      summary: 'Retrieve product info for a particular barcode number (UPC, EAN, or ISBN).',
      operationId: 'getProductInfo',
    },
  })
