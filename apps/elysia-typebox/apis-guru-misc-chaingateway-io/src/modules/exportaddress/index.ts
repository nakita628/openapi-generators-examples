import { Elysia } from 'elysia'
import { ExportAddressSchema, ExportAddressRequestSchema } from '../../components/schemas'
import { ExportaddressModel } from './model'

export const exportaddress = new Elysia()
  .model({ ExportAddress: ExportAddressSchema, ExportAddressRequest: ExportAddressRequestSchema })
  .post('/exportAddress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportaddressModel.exportAddressHeaders,
    body: 'ExportAddressRequest',
    response: { 200: 'ExportAddress' },
    detail: {
      tags: ['Address Requests'],
      summary: 'exportAddress',
      description: 'Returns all ethereum addresses created with an account.',
      operationId: 'exportAddress',
    },
  })
