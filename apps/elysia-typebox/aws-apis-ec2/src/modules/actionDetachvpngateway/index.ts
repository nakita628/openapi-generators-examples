import { Elysia, t } from 'elysia'
import { ActionDetachvpngatewayModel } from './model'

export const actionDetachvpngateway = new Elysia()
  .get('/#Action=DetachVpnGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachvpngatewayModel.GET_DetachVpnGatewayQuery,
    headers: ActionDetachvpngatewayModel.GET_DetachVpnGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described).</p> <p>You must wait for the attachment's state to switch to <code>detached</code> before you can delete the VPC or attach a different VPC to the virtual private gateway.</p>",
      operationId: 'GET_DetachVpnGateway',
    },
  })
  .post('/#Action=DetachVpnGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachvpngatewayModel.POST_DetachVpnGatewayQuery,
    headers: ActionDetachvpngatewayModel.POST_DetachVpnGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described).</p> <p>You must wait for the attachment's state to switch to <code>detached</code> before you can delete the VPC or attach a different VPC to the virtual private gateway.</p>",
      operationId: 'POST_DetachVpnGateway',
    },
  })
