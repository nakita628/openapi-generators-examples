import { Elysia, t } from 'elysia'
import { ActionAssociateroutetableModel } from './model'

export const actionAssociateroutetable = new Elysia()
  .get('/#Action=AssociateRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateroutetableModel.GET_AssociateRouteTableQuery,
    headers: ActionAssociateroutetableModel.GET_AssociateRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_AssociateRouteTable',
    },
  })
  .post('/#Action=AssociateRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociateroutetableModel.POST_AssociateRouteTableQuery,
    headers: ActionAssociateroutetableModel.POST_AssociateRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_AssociateRouteTable',
    },
  })
