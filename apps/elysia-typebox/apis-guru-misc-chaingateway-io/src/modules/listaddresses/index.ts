import { Elysia } from 'elysia'
import { AddressSchema, ListAddressesSchema } from '../../components/schemas'
import { ListaddressesModel } from './model'

export const listaddresses = new Elysia()
  .model({ Address: AddressSchema, ListAddresses: ListAddressesSchema })
  .post('/listAddresses', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ListaddressesModel.listAddressesHeaders,
    response: { 200: 'ListAddresses' },
    detail: {
      tags: ['Address Requests'],
      summary: 'listAddresses',
      description: 'Returns all ethereum addresses created with an account.',
      operationId: 'listAddresses',
    },
  })
