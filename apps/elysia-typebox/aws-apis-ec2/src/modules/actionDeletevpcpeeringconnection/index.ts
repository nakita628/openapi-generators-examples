import { Elysia, t } from 'elysia'
import { ActionDeletevpcpeeringconnectionModel } from './model'

export const actionDeletevpcpeeringconnection = new Elysia()
  .get('/#Action=DeleteVpcPeeringConnection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpcpeeringconnectionModel.GET_DeleteVpcPeeringConnectionQuery,
    headers: ActionDeletevpcpeeringconnectionModel.GET_DeleteVpcPeeringConnectionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the accepter VPC can delete the VPC peering connection if it's in the <code>active</code> state. The owner of the requester VPC can delete a VPC peering connection in the <code>pending-acceptance</code> state. You cannot delete a VPC peering connection that's in the <code>failed</code> state.",
      operationId: 'GET_DeleteVpcPeeringConnection',
    },
  })
  .post('/#Action=DeleteVpcPeeringConnection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevpcpeeringconnectionModel.POST_DeleteVpcPeeringConnectionQuery,
    headers: ActionDeletevpcpeeringconnectionModel.POST_DeleteVpcPeeringConnectionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the accepter VPC can delete the VPC peering connection if it's in the <code>active</code> state. The owner of the requester VPC can delete a VPC peering connection in the <code>pending-acceptance</code> state. You cannot delete a VPC peering connection that's in the <code>failed</code> state.",
      operationId: 'POST_DeleteVpcPeeringConnection',
    },
  })
