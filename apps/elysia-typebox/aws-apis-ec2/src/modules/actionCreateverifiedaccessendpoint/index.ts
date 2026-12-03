import { Elysia, t } from 'elysia'
import {
  CreateVerifiedAccessEndpointSubnetIdListSchema,
  LoadBalancerArnSchema,
  NetworkInterfaceIdSchema,
  ResourceTypeSchema,
  StringSchema,
  SubnetIdSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../../components/schemas'
import { ActionCreateverifiedaccessendpointModel } from './model'

export const actionCreateverifiedaccessendpoint = new Elysia()
  .model({
    CreateVerifiedAccessEndpointSubnetIdList: CreateVerifiedAccessEndpointSubnetIdListSchema,
    LoadBalancerArn: LoadBalancerArnSchema,
    NetworkInterfaceId: NetworkInterfaceIdSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    SubnetId: SubnetIdSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
    VerifiedAccessEndpointPortNumber: VerifiedAccessEndpointPortNumberSchema,
    VerifiedAccessEndpointProtocol: VerifiedAccessEndpointProtocolSchema,
  })
  .get('/#Action=CreateVerifiedAccessEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateverifiedaccessendpointModel.GET_CreateVerifiedAccessEndpointQuery,
    headers: ActionCreateverifiedaccessendpointModel.GET_CreateVerifiedAccessEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
      operationId: 'GET_CreateVerifiedAccessEndpoint',
    },
  })
  .post('/#Action=CreateVerifiedAccessEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateverifiedaccessendpointModel.POST_CreateVerifiedAccessEndpointQuery,
    headers: ActionCreateverifiedaccessendpointModel.POST_CreateVerifiedAccessEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
      operationId: 'POST_CreateVerifiedAccessEndpoint',
    },
  })
