import { Elysia } from 'elysia'
import { DeleteAddressSchema, DeleteAddressRequestSchema } from '../../components/schemas'
import { DeleteaddressModel } from './model'

export const deleteaddress = new Elysia()
  .model({ DeleteAddress: DeleteAddressSchema, DeleteAddressRequest: DeleteAddressRequestSchema })
  .post('/deleteAddress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteaddressModel.deleteAddressHeaders,
    body: 'DeleteAddressRequest',
    response: { 200: 'DeleteAddress' },
    detail: {
      tags: ['Address Requests'],
      summary: 'deleteAddress',
      description: 'Deletes an existing ethereum address. Be careful when using this function.',
      operationId: 'deleteAddress',
    },
  })
