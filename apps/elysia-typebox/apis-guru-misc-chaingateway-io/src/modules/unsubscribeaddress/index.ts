import { Elysia } from 'elysia'
import { UnsubscribeAddressSchema, UnsubscribeAddressRequestSchema } from '../../components/schemas'
import { UnsubscribeaddressModel } from './model'

export const unsubscribeaddress = new Elysia()
  .model({
    UnsubscribeAddress: UnsubscribeAddressSchema,
    UnsubscribeAddressRequest: UnsubscribeAddressRequestSchema,
  })
  .post('/unsubscribeAddress', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UnsubscribeaddressModel.unsubscribeAddressHeaders,
    body: 'UnsubscribeAddressRequest',
    response: { 200: 'UnsubscribeAddress' },
    detail: {
      tags: ['Subscription/IPN Requests'],
      summary: 'unsubscribeAddress',
      description:
        'Deletes an existing subscription/IPN for the given address (and contractaddress).',
      operationId: 'unsubscribeAddress',
    },
  })
