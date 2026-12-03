import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeclientvpnconnectionsModel } from './model'

export const actionDescribeclientvpnconnections = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeClientVpnConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclientvpnconnectionsModel.GET_DescribeClientVpnConnectionsQuery,
    headers: ActionDescribeclientvpnconnectionsModel.GET_DescribeClientVpnConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes active client connections and connections that have been terminated within the last 60 minutes for the specified Client VPN endpoint.',
      operationId: 'GET_DescribeClientVpnConnections',
    },
  })
  .post('/#Action=DescribeClientVpnConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclientvpnconnectionsModel.POST_DescribeClientVpnConnectionsQuery,
    headers: ActionDescribeclientvpnconnectionsModel.POST_DescribeClientVpnConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes active client connections and connections that have been terminated within the last 60 minutes for the specified Client VPN endpoint.',
      operationId: 'POST_DescribeClientVpnConnections',
    },
  })
