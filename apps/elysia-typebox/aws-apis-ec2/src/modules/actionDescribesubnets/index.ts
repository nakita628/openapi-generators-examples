import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribesubnetsModel } from './model'

export const actionDescribesubnets = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeSubnets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesubnetsModel.GET_DescribeSubnetsQuery,
    headers: ActionDescribesubnetsModel.GET_DescribeSubnetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your subnets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">Your VPC and subnets</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeSubnets',
    },
  })
  .post('/#Action=DescribeSubnets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesubnetsModel.POST_DescribeSubnetsQuery,
    headers: ActionDescribesubnetsModel.POST_DescribeSubnetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your subnets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">Your VPC and subnets</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeSubnets',
    },
  })
