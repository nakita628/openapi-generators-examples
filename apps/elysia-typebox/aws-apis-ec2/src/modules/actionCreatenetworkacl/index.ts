import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatenetworkaclModel } from './model'

export const actionCreatenetworkacl = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateNetworkAcl', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkaclModel.GET_CreateNetworkAclQuery,
    headers: ActionCreatenetworkaclModel.GET_CreateNetworkAclHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a network ACL in a VPC. Network ACLs provide an optional layer of security (in addition to security groups) for the instances in your VPC.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_CreateNetworkAcl',
    },
  })
  .post('/#Action=CreateNetworkAcl', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkaclModel.POST_CreateNetworkAclQuery,
    headers: ActionCreatenetworkaclModel.POST_CreateNetworkAclHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a network ACL in a VPC. Network ACLs provide an optional layer of security (in addition to security groups) for the instances in your VPC.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_CreateNetworkAcl',
    },
  })
