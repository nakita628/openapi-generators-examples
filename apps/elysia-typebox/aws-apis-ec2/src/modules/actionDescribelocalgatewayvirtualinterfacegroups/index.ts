import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribelocalgatewayvirtualinterfacegroupsModel } from './model'

export const actionDescribelocalgatewayvirtualinterfacegroups = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeLocalGatewayVirtualInterfaceGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribelocalgatewayvirtualinterfacegroupsModel.GET_DescribeLocalGatewayVirtualInterfaceGroupsQuery,
    headers:
      ActionDescribelocalgatewayvirtualinterfacegroupsModel.GET_DescribeLocalGatewayVirtualInterfaceGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified local gateway virtual interface groups.',
      operationId: 'GET_DescribeLocalGatewayVirtualInterfaceGroups',
    },
  })
  .post('/#Action=DescribeLocalGatewayVirtualInterfaceGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribelocalgatewayvirtualinterfacegroupsModel.POST_DescribeLocalGatewayVirtualInterfaceGroupsQuery,
    headers:
      ActionDescribelocalgatewayvirtualinterfacegroupsModel.POST_DescribeLocalGatewayVirtualInterfaceGroupsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified local gateway virtual interface groups.',
      operationId: 'POST_DescribeLocalGatewayVirtualInterfaceGroups',
    },
  })
