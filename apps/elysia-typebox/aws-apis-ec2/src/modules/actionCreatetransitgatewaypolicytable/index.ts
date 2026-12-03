import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetransitgatewaypolicytableModel } from './model'

export const actionCreatetransitgatewaypolicytable = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTransitGatewayPolicyTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewaypolicytableModel.GET_CreateTransitGatewayPolicyTableQuery,
    headers: ActionCreatetransitgatewaypolicytableModel.GET_CreateTransitGatewayPolicyTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Creates a transit gateway policy table.',
      operationId: 'GET_CreateTransitGatewayPolicyTable',
    },
  })
  .post('/#Action=CreateTransitGatewayPolicyTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetransitgatewaypolicytableModel.POST_CreateTransitGatewayPolicyTableQuery,
    headers: ActionCreatetransitgatewaypolicytableModel.POST_CreateTransitGatewayPolicyTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Creates a transit gateway policy table.',
      operationId: 'POST_CreateTransitGatewayPolicyTable',
    },
  })
