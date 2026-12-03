import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateinternetgatewayModel } from './model'

export const actionCreateinternetgateway = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateinternetgatewayModel.GET_CreateInternetGatewayQuery,
    headers: ActionCreateinternetgatewayModel.GET_CreateInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an internet gateway for use with a VPC. After creating the internet gateway, you attach it to a VPC using <a>AttachInternetGateway</a>.</p> <p>For more information about your VPC and internet gateway, see the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/">Amazon Virtual Private Cloud User Guide</a>.</p>',
      operationId: 'GET_CreateInternetGateway',
    },
  })
  .post('/#Action=CreateInternetGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateinternetgatewayModel.POST_CreateInternetGatewayQuery,
    headers: ActionCreateinternetgatewayModel.POST_CreateInternetGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an internet gateway for use with a VPC. After creating the internet gateway, you attach it to a VPC using <a>AttachInternetGateway</a>.</p> <p>For more information about your VPC and internet gateway, see the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/">Amazon Virtual Private Cloud User Guide</a>.</p>',
      operationId: 'POST_CreateInternetGateway',
    },
  })
