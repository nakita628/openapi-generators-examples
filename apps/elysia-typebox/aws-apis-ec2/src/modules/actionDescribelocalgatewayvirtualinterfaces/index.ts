import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribelocalgatewayvirtualinterfacesModel } from './model'

export const actionDescribelocalgatewayvirtualinterfaces = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeLocalGatewayVirtualInterfaces', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribelocalgatewayvirtualinterfacesModel.GET_DescribeLocalGatewayVirtualInterfacesQuery,
    headers:
      ActionDescribelocalgatewayvirtualinterfacesModel.GET_DescribeLocalGatewayVirtualInterfacesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified local gateway virtual interfaces.',
      operationId: 'GET_DescribeLocalGatewayVirtualInterfaces',
    },
  })
  .post('/#Action=DescribeLocalGatewayVirtualInterfaces', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribelocalgatewayvirtualinterfacesModel.POST_DescribeLocalGatewayVirtualInterfacesQuery,
    headers:
      ActionDescribelocalgatewayvirtualinterfacesModel.POST_DescribeLocalGatewayVirtualInterfacesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified local gateway virtual interfaces.',
      operationId: 'POST_DescribeLocalGatewayVirtualInterfaces',
    },
  })
