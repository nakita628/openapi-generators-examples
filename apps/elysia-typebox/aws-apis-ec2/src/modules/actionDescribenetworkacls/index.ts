import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribenetworkaclsModel } from './model'

export const actionDescribenetworkacls = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeNetworkAcls', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkaclsModel.GET_DescribeNetworkAclsQuery,
    headers: ActionDescribenetworkaclsModel.GET_DescribeNetworkAclsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your network ACLs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeNetworkAcls',
    },
  })
  .post('/#Action=DescribeNetworkAcls', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkaclsModel.POST_DescribeNetworkAclsQuery,
    headers: ActionDescribenetworkaclsModel.POST_DescribeNetworkAclsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your network ACLs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ACLs.html">Network ACLs</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeNetworkAcls',
    },
  })
