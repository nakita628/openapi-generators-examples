import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  DnsRecordIpTypeSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatevpcendpointModel } from './model'

export const actionCreatevpcendpoint = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DnsRecordIpType: DnsRecordIpTypeSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateVpcEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevpcendpointModel.GET_CreateVpcEndpointQuery,
    headers: ActionCreatevpcendpointModel.GET_CreateVpcEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a VPC endpoint for a specified service. An endpoint enables you to create a private connection between your VPC and the service. The service may be provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
      operationId: 'GET_CreateVpcEndpoint',
    },
  })
  .post('/#Action=CreateVpcEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevpcendpointModel.POST_CreateVpcEndpointQuery,
    headers: ActionCreatevpcendpointModel.POST_CreateVpcEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a VPC endpoint for a specified service. An endpoint enables you to create a private connection between your VPC and the service. The service may be provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/">Amazon Web Services PrivateLink Guide</a>.',
      operationId: 'POST_CreateVpcEndpoint',
    },
  })
