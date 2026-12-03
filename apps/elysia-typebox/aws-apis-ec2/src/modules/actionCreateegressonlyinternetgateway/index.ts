import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateegressonlyinternetgatewayModel } from './model'

export const actionCreateegressonlyinternetgateway = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateEgressOnlyInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateegressonlyinternetgatewayModel.GET_CreateEgressOnlyInternetGatewayQuery,
    headers: ActionCreateegressonlyinternetgatewayModel.GET_CreateEgressOnlyInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '[IPv6 only] Creates an egress-only internet gateway for your VPC. An egress-only internet gateway is used to enable outbound communication over IPv6 from instances in your VPC to the internet, and prevents hosts outside of your VPC from initiating an IPv6 connection with your instance.',
      operationId: 'GET_CreateEgressOnlyInternetGateway',
    },
  })
  .post('/#Action=CreateEgressOnlyInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateegressonlyinternetgatewayModel.POST_CreateEgressOnlyInternetGatewayQuery,
    headers: ActionCreateegressonlyinternetgatewayModel.POST_CreateEgressOnlyInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '[IPv6 only] Creates an egress-only internet gateway for your VPC. An egress-only internet gateway is used to enable outbound communication over IPv6 from instances in your VPC to the internet, and prevents hosts outside of your VPC from initiating an IPv6 connection with your instance.',
      operationId: 'POST_CreateEgressOnlyInternetGateway',
    },
  })
