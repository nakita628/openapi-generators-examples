import { Elysia, t } from 'elysia'
import { ActionRejectvpcendpointconnectionsModel } from './model'

export const actionRejectvpcendpointconnections = new Elysia()
  .get('/#Action=RejectVpcEndpointConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRejectvpcendpointconnectionsModel.GET_RejectVpcEndpointConnectionsQuery,
    headers: ActionRejectvpcendpointconnectionsModel.GET_RejectVpcEndpointConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Rejects VPC endpoint connection requests to your VPC endpoint service.',
      operationId: 'GET_RejectVpcEndpointConnections',
    },
  })
  .post('/#Action=RejectVpcEndpointConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRejectvpcendpointconnectionsModel.POST_RejectVpcEndpointConnectionsQuery,
    headers: ActionRejectvpcendpointconnectionsModel.POST_RejectVpcEndpointConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Rejects VPC endpoint connection requests to your VPC endpoint service.',
      operationId: 'POST_RejectVpcEndpointConnections',
    },
  })
