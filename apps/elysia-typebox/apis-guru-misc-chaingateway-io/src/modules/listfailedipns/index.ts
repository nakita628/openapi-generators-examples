import { Elysia } from 'elysia'
import { FailedIpnSchema, ListFailedIPNsSchema } from '../../components/schemas'
import { ListfailedipnsModel } from './model'

export const listfailedipns = new Elysia()
  .model({ FailedIpn: FailedIpnSchema, ListFailedIPNs: ListFailedIPNsSchema })
  .post('/listFailedIPNs', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ListfailedipnsModel.listFailedIPNsHeaders,
    response: { 200: 'ListFailedIPNs' },
    detail: {
      tags: ['Subscription/IPN Requests'],
      summary: 'listFailedIPNs',
      description: 'Returns all subscriptions/IPNs created with an account.',
      operationId: 'listFailedIPNs',
    },
  })
