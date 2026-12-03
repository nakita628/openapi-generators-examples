import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatepublicipv4poolModel } from './model'

export const actionCreatepublicipv4pool = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreatePublicIpv4Pool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatepublicipv4poolModel.GET_CreatePublicIpv4PoolQuery,
    headers: ActionCreatepublicipv4poolModel.GET_CreatePublicIpv4PoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a public IPv4 address pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. To monitor the status of pool creation, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribePublicIpv4Pools.html">DescribePublicIpv4Pools</a>.',
      operationId: 'GET_CreatePublicIpv4Pool',
    },
  })
  .post('/#Action=CreatePublicIpv4Pool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatepublicipv4poolModel.POST_CreatePublicIpv4PoolQuery,
    headers: ActionCreatepublicipv4poolModel.POST_CreatePublicIpv4PoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a public IPv4 address pool. A public IPv4 pool is an EC2 IP address pool required for the public IPv4 CIDRs that you own and bring to Amazon Web Services to manage with IPAM. IPv6 addresses you bring to Amazon Web Services, however, use IPAM pools only. To monitor the status of pool creation, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribePublicIpv4Pools.html">DescribePublicIpv4Pools</a>.',
      operationId: 'POST_CreatePublicIpv4Pool',
    },
  })
