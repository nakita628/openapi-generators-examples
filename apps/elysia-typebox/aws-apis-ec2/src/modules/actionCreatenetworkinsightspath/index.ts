import { Elysia, t } from 'elysia'
import {
  IpAddressSchema,
  PortSchema,
  RequestFilterPortRangeSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatenetworkinsightspathModel } from './model'

export const actionCreatenetworkinsightspath = new Elysia()
  .model({
    IpAddress: IpAddressSchema,
    Port: PortSchema,
    RequestFilterPortRange: RequestFilterPortRangeSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateNetworkInsightsPath', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkinsightspathModel.GET_CreateNetworkInsightsPathQuery,
    headers: ActionCreatenetworkinsightspathModel.GET_CreateNetworkInsightsPathHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
      operationId: 'GET_CreateNetworkInsightsPath',
    },
  })
  .post('/#Action=CreateNetworkInsightsPath', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkinsightspathModel.POST_CreateNetworkInsightsPathQuery,
    headers: ActionCreatenetworkinsightspathModel.POST_CreateNetworkInsightsPathHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
      operationId: 'POST_CreateNetworkInsightsPath',
    },
  })
