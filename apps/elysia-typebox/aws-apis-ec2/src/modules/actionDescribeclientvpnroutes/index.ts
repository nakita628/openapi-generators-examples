import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeclientvpnroutesModel } from './model'

export const actionDescribeclientvpnroutes = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeClientVpnRoutes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclientvpnroutesModel.GET_DescribeClientVpnRoutesQuery,
    headers: ActionDescribeclientvpnroutesModel.GET_DescribeClientVpnRoutesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the routes for the specified Client VPN endpoint.',
      operationId: 'GET_DescribeClientVpnRoutes',
    },
  })
  .post('/#Action=DescribeClientVpnRoutes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclientvpnroutesModel.POST_DescribeClientVpnRoutesQuery,
    headers: ActionDescribeclientvpnroutesModel.POST_DescribeClientVpnRoutesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the routes for the specified Client VPN endpoint.',
      operationId: 'POST_DescribeClientVpnRoutes',
    },
  })
