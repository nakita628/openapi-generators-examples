import { Elysia } from 'elysia'
import { IpnSchema, ListSubscribedAddressesSchema } from '../../components/schemas'
import { ListsubscribedaddressesModel } from './model'

export const listsubscribedaddresses = new Elysia()
  .model({ Ipn: IpnSchema, ListSubscribedAddresses: ListSubscribedAddressesSchema })
  .post('/listSubscribedAddresses', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ListsubscribedaddressesModel.listSubscribedAddressesHeaders,
    response: { 200: 'ListSubscribedAddresses' },
    detail: {
      tags: ['Subscription/IPN Requests'],
      summary: 'listSubscribedAddresses',
      description: 'Returns all subscriptions/IPNs created with an account.',
      operationId: 'listSubscribedAddresses',
    },
  })
