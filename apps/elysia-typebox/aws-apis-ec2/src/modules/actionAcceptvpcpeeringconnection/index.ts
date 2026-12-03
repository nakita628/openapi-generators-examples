import { Elysia, t } from 'elysia'
import { ActionAcceptvpcpeeringconnectionModel } from './model'

export const actionAcceptvpcpeeringconnection = new Elysia()
  .get('/#Action=AcceptVpcPeeringConnection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAcceptvpcpeeringconnectionModel.GET_AcceptVpcPeeringConnectionQuery,
    headers: ActionAcceptvpcpeeringconnectionModel.GET_AcceptVpcPeeringConnectionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Accept a VPC peering connection request. To accept a request, the VPC peering connection must be in the <code>pending-acceptance</code> state, and you must be the owner of the peer VPC. Use <a>DescribeVpcPeeringConnections</a> to view your outstanding VPC peering connection requests.</p> <p>For an inter-Region VPC peering connection request, you must accept the VPC peering connection in the Region of the accepter VPC.</p>',
      operationId: 'GET_AcceptVpcPeeringConnection',
    },
  })
  .post('/#Action=AcceptVpcPeeringConnection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAcceptvpcpeeringconnectionModel.POST_AcceptVpcPeeringConnectionQuery,
    headers: ActionAcceptvpcpeeringconnectionModel.POST_AcceptVpcPeeringConnectionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Accept a VPC peering connection request. To accept a request, the VPC peering connection must be in the <code>pending-acceptance</code> state, and you must be the owner of the peer VPC. Use <a>DescribeVpcPeeringConnections</a> to view your outstanding VPC peering connection requests.</p> <p>For an inter-Region VPC peering connection request, you must accept the VPC peering connection in the Region of the accepter VPC.</p>',
      operationId: 'POST_AcceptVpcPeeringConnection',
    },
  })
