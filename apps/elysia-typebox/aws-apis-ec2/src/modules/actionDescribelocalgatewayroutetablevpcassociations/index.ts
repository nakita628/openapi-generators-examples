import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribelocalgatewayroutetablevpcassociationsModel } from './model'

export const actionDescribelocalgatewayroutetablevpcassociations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeLocalGatewayRouteTableVpcAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribelocalgatewayroutetablevpcassociationsModel.GET_DescribeLocalGatewayRouteTableVpcAssociationsQuery,
    headers:
      ActionDescribelocalgatewayroutetablevpcassociationsModel.GET_DescribeLocalGatewayRouteTableVpcAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified associations between VPCs and local gateway route tables.',
      operationId: 'GET_DescribeLocalGatewayRouteTableVpcAssociations',
    },
  })
  .post('/#Action=DescribeLocalGatewayRouteTableVpcAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribelocalgatewayroutetablevpcassociationsModel.POST_DescribeLocalGatewayRouteTableVpcAssociationsQuery,
    headers:
      ActionDescribelocalgatewayroutetablevpcassociationsModel.POST_DescribeLocalGatewayRouteTableVpcAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified associations between VPCs and local gateway route tables.',
      operationId: 'POST_DescribeLocalGatewayRouteTableVpcAssociations',
    },
  })
