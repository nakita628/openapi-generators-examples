import { Elysia, t } from 'elysia'
import { ActionDisassociateroutetableModel } from './model'

export const actionDisassociateroutetable = new Elysia()
  .get('/#Action=DisassociateRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateroutetableModel.GET_DisassociateRouteTableQuery,
    headers: ActionDisassociateroutetableModel.GET_DisassociateRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates a subnet or gateway from a route table.</p> <p>After you perform this action, the subnet no longer uses the routes in the route table. Instead, it uses the routes in the VPC\'s main route table. For more information about route tables, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_DisassociateRouteTable',
    },
  })
  .post('/#Action=DisassociateRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociateroutetableModel.POST_DisassociateRouteTableQuery,
    headers: ActionDisassociateroutetableModel.POST_DisassociateRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates a subnet or gateway from a route table.</p> <p>After you perform this action, the subnet no longer uses the routes in the route table. Instead, it uses the routes in the VPC\'s main route table. For more information about route tables, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_DisassociateRouteTable',
    },
  })
