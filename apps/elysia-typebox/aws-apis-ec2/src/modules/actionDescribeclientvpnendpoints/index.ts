import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeclientvpnendpointsModel } from './model'

export const actionDescribeclientvpnendpoints = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeClientVpnEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclientvpnendpointsModel.GET_DescribeClientVpnEndpointsQuery,
    headers: ActionDescribeclientvpnendpointsModel.GET_DescribeClientVpnEndpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Client VPN endpoints in the account.',
      operationId: 'GET_DescribeClientVpnEndpoints',
    },
  })
  .post('/#Action=DescribeClientVpnEndpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclientvpnendpointsModel.POST_DescribeClientVpnEndpointsQuery,
    headers: ActionDescribeclientvpnendpointsModel.POST_DescribeClientVpnEndpointsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Client VPN endpoints in the account.',
      operationId: 'POST_DescribeClientVpnEndpoints',
    },
  })
