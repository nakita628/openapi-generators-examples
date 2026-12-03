import { Elysia } from 'elysia'
import { SubscribeAddressSchema, SubscribeAddressRequestSchema } from '../../components/schemas'
import { SubscribeaddressModel } from './model'

export const subscribeaddress = new Elysia()
  .model({
    SubscribeAddress: SubscribeAddressSchema,
    SubscribeAddressRequest: SubscribeAddressRequestSchema,
  })
  .post('/subscribeAddress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SubscribeaddressModel.subscribeAddressHeaders,
    body: 'SubscribeAddressRequest',
    response: { 200: 'SubscribeAddress' },
    detail: {
      tags: ['Subscription/IPN Requests'],
      summary: 'subscribeAddress',
      description:
        "Creates a new subscription/IPN for the given address (and contractaddress). You will receive a notification to the given url every time a deposit is received. Unsubscribe the address before sending tokens/ETH from it or you won't get reliable notifications anymore.\r\n",
      operationId: 'subscribeAddress',
    },
  })
