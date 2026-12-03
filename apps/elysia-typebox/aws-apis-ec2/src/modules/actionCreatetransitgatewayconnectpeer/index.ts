import { Elysia, t } from 'elysia'
import {
  LongSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetransitgatewayconnectpeerModel } from './model'

export const actionCreatetransitgatewayconnectpeer = new Elysia()
  .model({
    Long: LongSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTransitGatewayConnectPeer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayconnectpeerModel.GET_CreateTransitGatewayConnectPeerQuery,
    headers: ActionCreatetransitgatewayconnectpeerModel.GET_CreateTransitGatewayConnectPeerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Connect peer for a specified transit gateway Connect attachment between a transit gateway and an appliance.</p> <p>The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html#tgw-connect-peer">Connect peers</a> in the <i>Transit Gateways Guide</i>.</p>',
      operationId: 'GET_CreateTransitGatewayConnectPeer',
    },
  })
  .post('/#Action=CreateTransitGatewayConnectPeer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayconnectpeerModel.POST_CreateTransitGatewayConnectPeerQuery,
    headers: ActionCreatetransitgatewayconnectpeerModel.POST_CreateTransitGatewayConnectPeerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Connect peer for a specified transit gateway Connect attachment between a transit gateway and an appliance.</p> <p>The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html#tgw-connect-peer">Connect peers</a> in the <i>Transit Gateways Guide</i>.</p>',
      operationId: 'POST_CreateTransitGatewayConnectPeer',
    },
  })
