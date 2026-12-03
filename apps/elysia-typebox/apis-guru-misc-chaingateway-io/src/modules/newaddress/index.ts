import { Elysia } from 'elysia'
import { NewAddressSchema, NewAddressRequestSchema } from '../../components/schemas'
import { NewaddressModel } from './model'

export const newaddress = new Elysia()
  .model({ NewAddress: NewAddressSchema, NewAddressRequest: NewAddressRequestSchema })
  .post('/newAddress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: NewaddressModel.newAddressHeaders,
    body: 'NewAddressRequest',
    response: { 200: 'NewAddress' },
    detail: {
      tags: ['Address Requests'],
      summary: 'newAddress',
      description:
        "Generates a new ethereum addresses you can use to send or receive funds. Do not lose the password! We can't restore access to an address if you lose it.",
      operationId: 'newAddress',
    },
  })
