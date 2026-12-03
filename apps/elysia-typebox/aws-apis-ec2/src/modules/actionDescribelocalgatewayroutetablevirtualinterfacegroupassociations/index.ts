import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribelocalgatewayroutetablevirtualinterfacegroupassociationsModel } from './model'

export const actionDescribelocalgatewayroutetablevirtualinterfacegroupassociations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get(
    '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        ActionDescribelocalgatewayroutetablevirtualinterfacegroupassociationsModel.GET_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsQuery,
      headers:
        ActionDescribelocalgatewayroutetablevirtualinterfacegroupassociationsModel.GET_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        description:
          'Describes the associations between virtual interface groups and local gateway route tables.',
        operationId: 'GET_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      },
    },
  )
  .post(
    '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        ActionDescribelocalgatewayroutetablevirtualinterfacegroupassociationsModel.POST_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsQuery,
      headers:
        ActionDescribelocalgatewayroutetablevirtualinterfacegroupassociationsModel.POST_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: [],
        description:
          'Describes the associations between virtual interface groups and local gateway route tables.',
        operationId: 'POST_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      },
    },
  )
