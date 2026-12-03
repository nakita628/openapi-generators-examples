import { Elysia, t } from 'elysia'
import {
  ProtocolValueSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetransitgatewayconnectModel } from './model'

export const actionCreatetransitgatewayconnect = new Elysia()
  .model({
    ProtocolValue: ProtocolValueSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTransitGatewayConnect', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayconnectModel.GET_CreateTransitGatewayConnectQuery,
    headers: ActionCreatetransitgatewayconnectModel.GET_CreateTransitGatewayConnectHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance.</p> <p>A Connect attachment uses an existing VPC or Amazon Web Services Direct Connect attachment as the underlying transport mechanism.</p>',
      operationId: 'GET_CreateTransitGatewayConnect',
    },
  })
  .post('/#Action=CreateTransitGatewayConnect', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewayconnectModel.POST_CreateTransitGatewayConnectQuery,
    headers: ActionCreatetransitgatewayconnectModel.POST_CreateTransitGatewayConnectHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance.</p> <p>A Connect attachment uses an existing VPC or Amazon Web Services Direct Connect attachment as the underlying transport mechanism.</p>',
      operationId: 'POST_CreateTransitGatewayConnect',
    },
  })
