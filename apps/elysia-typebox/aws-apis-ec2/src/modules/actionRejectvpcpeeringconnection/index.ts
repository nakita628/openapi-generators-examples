import { Elysia, t } from 'elysia'
import { ActionRejectvpcpeeringconnectionModel } from './model'

export const actionRejectvpcpeeringconnection = new Elysia()
  .get('/#Action=RejectVpcPeeringConnection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRejectvpcpeeringconnectionModel.GET_RejectVpcPeeringConnectionQuery,
    headers: ActionRejectvpcpeeringconnectionModel.GET_RejectVpcPeeringConnectionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Rejects a VPC peering connection request. The VPC peering connection must be in the <code>pending-acceptance</code> state. Use the <a>DescribeVpcPeeringConnections</a> request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use <a>DeleteVpcPeeringConnection</a>.',
      operationId: 'GET_RejectVpcPeeringConnection',
    },
  })
  .post('/#Action=RejectVpcPeeringConnection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRejectvpcpeeringconnectionModel.POST_RejectVpcPeeringConnectionQuery,
    headers: ActionRejectvpcpeeringconnectionModel.POST_RejectVpcPeeringConnectionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Rejects a VPC peering connection request. The VPC peering connection must be in the <code>pending-acceptance</code> state. Use the <a>DescribeVpcPeeringConnections</a> request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use <a>DeleteVpcPeeringConnection</a>.',
      operationId: 'POST_RejectVpcPeeringConnection',
    },
  })
