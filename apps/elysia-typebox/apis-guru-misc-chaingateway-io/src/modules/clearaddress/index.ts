import { Elysia } from 'elysia'
import { ClearAddressSchema, ClearAddressRequestSchema } from '../../components/schemas'
import { ClearaddressModel } from './model'

export const clearaddress = new Elysia()
  .model({ ClearAddress: ClearAddressSchema, ClearAddressRequest: ClearAddressRequestSchema })
  .post('/clearAddress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ClearaddressModel.clearAddressHeaders,
    body: 'ClearAddressRequest',
    response: { 200: 'ClearAddress' },
    detail: {
      tags: ['Transaction Requests'],
      summary: 'clearAddress',
      description:
        'Sends all available ethereum funds of an address to a specified receiver address.',
      operationId: 'clearAddress',
    },
  })
