import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribenetworkinterfacesModel } from './model'

export const actionDescribenetworkinterfaces = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeNetworkInterfaces', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkinterfacesModel.GET_DescribeNetworkInterfacesQuery,
    headers: ActionDescribenetworkinterfacesModel.GET_DescribeNetworkInterfacesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your network interfaces.',
      operationId: 'GET_DescribeNetworkInterfaces',
    },
  })
  .post('/#Action=DescribeNetworkInterfaces', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkinterfacesModel.POST_DescribeNetworkInterfacesQuery,
    headers: ActionDescribenetworkinterfacesModel.POST_DescribeNetworkInterfacesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more of your network interfaces.',
      operationId: 'POST_DescribeNetworkInterfaces',
    },
  })
