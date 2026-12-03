import { Elysia, t } from 'elysia'
import { ActionAcceptvpcendpointconnectionsModel } from './model'

export const actionAcceptvpcendpointconnections = new Elysia()
  .get('/#Action=AcceptVpcEndpointConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAcceptvpcendpointconnectionsModel.GET_AcceptVpcEndpointConnectionsQuery,
    headers: ActionAcceptvpcendpointconnectionsModel.GET_AcceptVpcEndpointConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Accepts connection requests to your VPC endpoint service.',
      operationId: 'GET_AcceptVpcEndpointConnections',
    },
  })
  .post('/#Action=AcceptVpcEndpointConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAcceptvpcendpointconnectionsModel.POST_AcceptVpcEndpointConnectionsQuery,
    headers: ActionAcceptvpcendpointconnectionsModel.POST_AcceptVpcEndpointConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Accepts connection requests to your VPC endpoint service.',
      operationId: 'POST_AcceptVpcEndpointConnections',
    },
  })
