import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribevpcendpointconnectionsModel } from './model'

export const actionDescribevpcendpointconnections = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeVpcEndpointConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcendpointconnectionsModel.GET_DescribeVpcEndpointConnectionsQuery,
    headers: ActionDescribevpcendpointconnectionsModel.GET_DescribeVpcEndpointConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance.',
      operationId: 'GET_DescribeVpcEndpointConnections',
    },
  })
  .post('/#Action=DescribeVpcEndpointConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcendpointconnectionsModel.POST_DescribeVpcEndpointConnectionsQuery,
    headers: ActionDescribevpcendpointconnectionsModel.POST_DescribeVpcEndpointConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance.',
      operationId: 'POST_DescribeVpcEndpointConnections',
    },
  })
