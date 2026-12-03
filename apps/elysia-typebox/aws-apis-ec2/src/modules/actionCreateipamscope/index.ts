import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateipamscopeModel } from './model'

export const actionCreateipamscope = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateIpamScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateipamscopeModel.GET_CreateIpamScopeQuery,
    headers: ActionCreateipamscopeModel.GET_CreateIpamScopeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Create an IPAM scope. In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/add-scope-ipam.html">Add a scope</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
      operationId: 'GET_CreateIpamScope',
    },
  })
  .post('/#Action=CreateIpamScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateipamscopeModel.POST_CreateIpamScopeQuery,
    headers: ActionCreateipamscopeModel.POST_CreateIpamScopeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Create an IPAM scope. In IPAM, a scope is the highest-level container within IPAM. An IPAM contains two default scopes. Each scope represents the IP space for a single network. The private scope is intended for all private IP address space. The public scope is intended for all public IP address space. Scopes enable you to reuse IP addresses across multiple unconnected networks without causing IP address overlap or conflict.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/add-scope-ipam.html">Add a scope</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
      operationId: 'POST_CreateIpamScope',
    },
  })
