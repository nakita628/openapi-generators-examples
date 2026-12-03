import { Elysia, t } from 'elysia'
import {
  RequestIpamResourceTagSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateipampoolModel } from './model'

export const actionCreateipampool = new Elysia()
  .model({
    RequestIpamResourceTag: RequestIpamResourceTagSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateIpamPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateipampoolModel.GET_CreateIpamPoolQuery,
    headers: ActionCreateipampoolModel.GET_CreateIpamPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Create an IP address pool for Amazon VPC IP Address Manager (IPAM). In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-top-ipam.html">Create a top-level pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'GET_CreateIpamPool',
    },
  })
  .post('/#Action=CreateIpamPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateipampoolModel.POST_CreateIpamPoolQuery,
    headers: ActionCreateipampoolModel.POST_CreateIpamPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Create an IP address pool for Amazon VPC IP Address Manager (IPAM). In IPAM, a pool is a collection of contiguous IP addresses CIDRs. Pools enable you to organize your IP addresses according to your routing and security needs. For example, if you have separate routing and security needs for development and production applications, you can create a pool for each.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/create-top-ipam.html">Create a top-level pool</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'POST_CreateIpamPool',
    },
  })
